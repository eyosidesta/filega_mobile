import { useMemo } from 'react'
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import { Platform } from 'react-native'
import Constants from 'expo-constants'
import { useBusinesses } from '../hooks/useBusinesses'
import { colors } from '../theme/tokens'

const FALLBACK_REGION = {
  latitude: 56,
  longitude: -97,
  latitudeDelta: 30,
  longitudeDelta: 30,
}

export default function MapScreen() {
  const { data = [], isLoading, isError } = useBusinesses()
  const { googleMapsApiKey } = Constants.expoConfig?.extra || {}
  const navigation = useNavigation()

  const points = useMemo(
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

  return (
    <View style={styles.container}>
      {isLoading && <ActivityIndicator color={colors.accent} style={styles.overlay} />}
      {isError && <Text style={styles.error}>Could not load map data.</Text>}
      {!isLoading && !isError && (
        // <MapView
        //   style={styles.map}
        //   // Expo Go on iOS uses Apple Maps; only set Google provider where supported
        //   provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        //   initialRegion={FALLBACK_REGION}
        //   showsUserLocation={false}
        //   googleMapsApiKey={googleMapsApiKey}
        // >
        <MapView
          style={styles.map}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          initialRegion={FALLBACK_REGION}
          showsUserLocation={false}
          {...(Platform.OS === 'android' && googleMapsApiKey
            ? { googleMapsApiKey }
            : {})}
        >

          {points.map((b) => (
            <Marker
              key={b.id}
              coordinate={{ latitude: Number(b.lat), longitude: Number(b.lng) }}
              title={b.name}
              description={`${b.category || ''} ${b.city || ''}`}
              onPress={() => navigation.navigate('Detail', { id: b.id })}
            />
          ))}
        </MapView>
      )}
      {!googleMapsApiKey && <Text style={styles.error}>Set GOOGLE_MAPS_API_KEY to enable the map.</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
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
})

