import { useMemo, useState, useRef, useEffect, useCallback } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import { Platform } from 'react-native'
import Constants from 'expo-constants'
import Supercluster from 'supercluster'
import { useBusinesses } from '../hooks/useBusinesses'
import { colors, spacing, radii, shadows } from '../theme/tokens'
import BusinessListItem from '../components/BusinessListItem'

const FALLBACK_REGION = {
  latitude: 56,
  longitude: -97,
  latitudeDelta: 60,
  longitudeDelta: 70,
}

function regionToBBox(region) {
  const halfLat = region.latitudeDelta / 2
  const halfLng = region.longitudeDelta / 2
  return [region.longitude - halfLng, region.latitude - halfLat, region.longitude + halfLng, region.latitude + halfLat]
}

function regionToZoom(region) {
  const angle = region.longitudeDelta
  return Math.round(Math.log(360 / angle) / Math.LN2)
}

const edgePadding = { top: 48, right: 48, bottom: 48, left: 48 }

function computeRegion(coords) {
  if (!coords.length) return FALLBACK_REGION
  let minLat = Number.POSITIVE_INFINITY
  let maxLat = Number.NEGATIVE_INFINITY
  let minLng = Number.POSITIVE_INFINITY
  let maxLng = Number.NEGATIVE_INFINITY
  coords.forEach(({ latitude, longitude }) => {
    minLat = Math.min(minLat, latitude)
    maxLat = Math.max(maxLat, latitude)
    minLng = Math.min(minLng, longitude)
    maxLng = Math.max(maxLng, longitude)
  })
  const latitude = (minLat + maxLat) / 2
  const longitude = (minLng + maxLng) / 2
  const latitudeDelta = Math.max((maxLat - minLat) * 1.6, 0.5)
  const longitudeDelta = Math.max((maxLng - minLng) * 1.6, 0.5)
  return { latitude, longitude, latitudeDelta, longitudeDelta }
}

export default function MapScreen() {
  const { data = [], isLoading, isError } = useBusinesses()
  const { googleMapsApiKey } = Constants.expoConfig?.extra || {}
  const navigation = useNavigation()
  const mapRef = useRef(null)
  const [mapReady, setMapReady] = useState(false)
  const lastFitKey = useRef('')

  const [country, setCountry] = useState('ALL')
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState(FALLBACK_REGION)

  const normalizeCountry = (val = '') => {
    const t = val.trim().toUpperCase()
    if (!t) return ''
    if (t.includes('UNITED') || t === 'US' || t === 'USA') return 'US'
    if (t.includes('CAN')) return 'CA'
    return t
  }

  const validPoints = useMemo(
    () =>
      data.filter((b) => {
        const lat = Number(b.lat)
        const lng = Number(b.lng)
        if (Number.isNaN(lat) || Number.isNaN(lng)) return false
        if (lat === 0 && lng === 0) return false
        return true
      }),
    [data]
  )

  const categories = useMemo(() => {
    const set = new Map()
    validPoints.forEach((b) => {
      if (b.category) {
        const key = b.category.toLowerCase()
        if (!set.has(key)) set.set(key, b.category)
      }
    })
    return Array.from(set.values()).sort((a, b) => a.localeCompare(b))
  }, [validPoints])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    const wantCountry = country === 'ALL' ? '' : country
    return validPoints.filter((b) => {
      const bCountry = normalizeCountry(b.country)
      if (wantCountry && bCountry !== wantCountry) return false
      if (category && (b.category || '').toLowerCase() !== category.toLowerCase()) return false
      if (!term) return true
      const haystack = `${b.name || ''} ${b.city || ''} ${b.provinceOrState || ''}`.toLowerCase()
      return haystack.includes(term)
    })
  }, [validPoints, country, category, search])

  useEffect(() => {
    if (!mapReady || !mapRef.current) return
    if (filtered.length === 0) {
      setRegion(FALLBACK_REGION)
      mapRef.current.animateToRegion(FALLBACK_REGION, 300)
      return
    }
    const coords = filtered.map((b) => ({
      latitude: Number(b.lat),
      longitude: Number(b.lng),
    }))
    const fitRegion = computeRegion(coords)
    const key = `${country}|${category}|${search}|${coords.map((c) => `${c.latitude},${c.longitude}`).join(';')}`
    if (lastFitKey.current !== key) {
      lastFitKey.current = key
      setRegion(fitRegion)
      setTimeout(() => {
        if (!mapRef.current) return
        mapRef.current.fitToCoordinates(coords, { edgePadding, animated: true })
      }, 150)
    }
  }, [filtered, mapReady, country, category, search])

  const geoPoints = useMemo(
    () =>
      filtered.map((b) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [Number(b.lng), Number(b.lat)] },
        properties: { point: true, business: b },
      })),
    [filtered]
  )

  const clusterIndex = useMemo(() => {
    const index = new Supercluster({
      radius: 60,
      maxZoom: 16,
    })
    return index.load(geoPoints)
  }, [geoPoints])

  const clusters = useMemo(() => {
    if (!clusterIndex) return []
    const bbox = regionToBBox(region)
    const zoom = regionToZoom(region)
    return clusterIndex.getClusters(bbox, Math.max(0, Math.min(zoom, 20)))
  }, [clusterIndex, region])

  const onClusterPress = useCallback(
    (cluster) => {
      if (!mapRef.current || !clusterIndex) return
      const expansionZoom = clusterIndex.getClusterExpansionZoom(cluster.id)
      const center = {
        latitude: cluster.geometry.coordinates[1],
        longitude: cluster.geometry.coordinates[0],
      }
      const newDelta = Math.max(region.latitudeDelta, region.longitudeDelta) / 3.2
      mapRef.current.animateToRegion(
        {
          latitude: center.latitude,
          longitude: center.longitude,
          latitudeDelta: newDelta / (expansionZoom / 2.2 || 1),
          longitudeDelta: newDelta / (expansionZoom / 2.2 || 1),
        },
        450
      )
    },
    [clusterIndex, region]
  )

  const sortedList = useMemo(
    () => [...filtered].sort((a, b) => (a.category || '').localeCompare(b.category || '') || a.name.localeCompare(b.name)),
    [filtered]
  )

  return (
    <View style={styles.container}>
      <View style={styles.mapWrap}>
        {isLoading && <ActivityIndicator color={colors.accent} style={styles.overlay} />}
        {isError && <Text style={styles.error}>Could not load map data.</Text>}
        {!isLoading && !isError && (
          <MapView
            ref={mapRef}
            style={styles.map}
            provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
            showsUserLocation={false}
            initialRegion={region}
            onRegionChangeComplete={setRegion}
            onMapReady={() => setMapReady(true)}
            {...(Platform.OS === 'android' && googleMapsApiKey ? { googleMapsApiKey } : {})}
          >
            {clusters.map((feature) => {
              const [lng, lat] = feature.geometry.coordinates
              const isCluster = feature.properties.cluster
              if (isCluster) {
                return (
                  <Marker
                    key={`cluster-${feature.id}`}
                    coordinate={{ latitude: lat, longitude: lng }}
                    onPress={() => onClusterPress(feature)}
                  >
                    <View style={styles.cluster}>
                      <Text style={styles.clusterText}>{feature.properties.point_count}</Text>
                    </View>
                  </Marker>
                )
              }
              const b = feature.properties.business
              return (
                <Marker
                  key={b.id}
                  coordinate={{ latitude: Number(b.lat), longitude: Number(b.lng) }}
                  title={b.name}
                  description={`${b.category || ''} ${b.city || ''}`}
                  onPress={() => navigation.navigate('Detail', { id: b.id })}
                />
              )
            })}
          </MapView>
        )}
        {!googleMapsApiKey && <Text style={styles.error}>Set GOOGLE_MAPS_API_KEY to enable the map.</Text>}
      </View>

      <View style={styles.filters}>
        <View style={styles.row}>
          {[
            { label: 'All', value: 'ALL' },
            { label: 'US', value: 'US' },
            { label: 'Canada', value: 'CA' },
          ].map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.pill, country === opt.value && styles.pillActive]}
              onPress={() => setCountry(opt.value)}
            >
              <Text style={[styles.pillText, country === opt.value && styles.pillTextActive]}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.row}>
          <ScrollCategories categories={categories} value={category} onChange={setCategory} />
        </View>

        <TextInput
          style={styles.search}
          placeholder="Search by city, province, business name"
          placeholderTextColor={colors.textDim}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={sortedList}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <BusinessListItem item={item} onPress={() => navigation.navigate('Detail', { id: item.id })} />
        )}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Restaurants & Businesses</Text>
            <Text style={styles.listSubtitle}>{sortedList.length} results</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.error}>No businesses match filters.</Text>}
      />
    </View>
  )
}

function ScrollCategories({ categories, value, onChange }) {
  return (
    <View style={styles.catRow}>
      <TouchableOpacity style={[styles.pill, !value && styles.pillActive]} onPress={() => onChange('')}>
        <Text style={[styles.pillText, !value && styles.pillTextActive]}>All categories</Text>
      </TouchableOpacity>
      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={[styles.pill, value === cat && styles.pillActive]}
          onPress={() => onChange(cat === value ? '' : cat)}
        >
          <Text style={[styles.pillText, value === cat && styles.pillTextActive]}>{cat}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  mapWrap: {
    height: 340,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  map: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  error: {
    color: '#f87171',
    padding: 12,
  },
  filters: {
    padding: spacing.md,
    gap: spacing.sm,
    backgroundColor: colors.bg,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  pillActive: {
    backgroundColor: colors.card,
    borderColor: colors.accent,
  },
  pillText: {
    color: colors.text,
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#0b1021',
  },
  search: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    backgroundColor: colors.card,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.bg,
  },
  listHeader: {
    paddingVertical: spacing.sm,
  },
  listTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  listSubtitle: {
    color: colors.textDim,
    fontSize: 13,
  },
  cluster: {
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#0b1021',
    ...shadows.lg,
  },
  clusterText: {
    color: '#0b1021',
    fontWeight: '800',
  },
  catRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
})

