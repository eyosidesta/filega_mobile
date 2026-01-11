import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  ScrollView,
  FlatList,
  ImageBackground,
  Pressable,
  Modal,
  Dimensions,
  Linking,
  Platform,
} from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useBusiness } from '../hooks/useBusiness'
import { colors, spacing, radii, gradients } from '../theme/tokens'
import { SafeAreaView } from 'react-native-safe-area-context'
import GlassCard from '../components/GlassCard'
import { LinearGradient } from 'expo-linear-gradient'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'

export default function DetailScreen() {
  const route = useRoute()
  const navigation = useNavigation()
  const { id } = route.params || {}
  const { data, isLoading, isError } = useBusiness(id)
  const [modalVisible, setModalVisible] = useState(false)
  const [modalIndex, setModalIndex] = useState(0)

  const hasCoords = data && Number(data.lat) && Number(data.lng)
  const images = (data?.images || []).slice(0, 10)
  const screenWidth = Dimensions.get('window').width

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="light" translucent backgroundColor="transparent" />
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=60',
        }}
        style={{ flex: 1 }}
      >
        <LinearGradient colors={gradients.backdrop} style={StyleSheet.absoluteFill} />
        <ScrollView contentContainerStyle={styles.container}>
          <Pressable style={styles.backRow} onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          {isLoading && <ActivityIndicator color={colors.accent} style={{ marginTop: spacing.lg }} />}
          {isError && <Text style={styles.error}>Could not load business.</Text>}
          {data && (
            <>
              <View style={styles.heroWrap}>
                {data.heroImage ? (
                  <Image source={{ uri: data.heroImage }} style={styles.hero} />
                ) : (
                  <View style={[styles.hero, styles.heroPlaceholder]}>
                    <Text style={styles.heroLetter}>{(data.name || '?')[0]}</Text>
                  </View>
                )}
                {data.subscription === 'PREMIUM' && <Text style={styles.badge}>Premium</Text>}
              </View>

              <GlassCard style={styles.card}>
                <View style={styles.header}>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={styles.title}>{data.name}</Text>
                    <Text style={styles.meta}>{data.category}</Text>
                    <Text style={styles.meta}>
                      {[data.city, data.provinceOrState, data.country].filter(Boolean).join(', ')}
                    </Text>
                  </View>
                  {data.phone ? (
                    <Pressable
                      style={styles.callButton}
                      onPress={() => Linking.openURL(`tel:${data.phone}`)}
                      hitSlop={10}
                    >
                      <Text style={styles.callText}>Call</Text>
                    </Pressable>
                  ) : null}
                </View>

                <View style={styles.chips}>
                  {data.phone ? <Text style={styles.contactChip}>📞 {data.phone}</Text> : null}
                  {data.email ? <Text style={styles.contactChip}>✉️ {data.email}</Text> : null}
                  {data.website ? (
                    <Pressable onPress={() => Linking.openURL(data.website)}>
                      <Text style={[styles.contactChip, styles.linkChip]}>🔗 {data.website}</Text>
                    </Pressable>
                  ) : null}
                  {data.street || data.city ? (
                    <Text style={styles.contactChip}>
                      📍 {[data.street, data.city, data.provinceOrState].filter(Boolean).join(', ')}
                    </Text>
                  ) : null}
                </View>
              </GlassCard>

              <GlassCard style={styles.card}>
                <Text style={styles.sectionTitle}>Business Overview</Text>
                <Text style={styles.bodyText}>
                  {data.description ||
                    `Serving ${data.city || 'the area'} with quality ${data.category || 'services'}.`}
                </Text>
              </GlassCard>

              <GlassCard style={styles.card}>
                <Text style={styles.sectionTitle}>Services & Solutions</Text>
                <Text style={styles.bodyText}>
                  {`Explore ${data.name || 'our business'} for ${data.category || 'tailored offerings'}. Contact us to learn more.`}
                </Text>
              </GlassCard>

              <GlassCard style={styles.card}>
                <Text style={styles.sectionTitle}>Gallery</Text>
                {images.length === 0 ? (
                  <Text style={styles.meta}>No images yet.</Text>
                ) : (
                  <FlatList
                    data={images}
                    keyExtractor={(uri, idx) => `${uri}-${idx}`}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={{ width: spacing.sm }} />}
                    renderItem={({ item, index }) => (
                      <Pressable
                        onPress={() => {
                          setModalIndex(index)
                          setModalVisible(true)
                        }}
                      >
                        <Image source={{ uri: item }} style={styles.galleryImg} />
                      </Pressable>
                    )}
                    contentContainerStyle={{ paddingVertical: spacing.sm }}
                  />
                )}
              </GlassCard>

              <GlassCard style={[styles.card, { padding: 0 }]}>
                <Text style={[styles.sectionTitle, { paddingHorizontal: spacing.md, paddingTop: spacing.md }]}>
                  Location
                </Text>
                <Pressable
                  onPress={() => {
                    if (!hasCoords) return
                    const lat = Number(data.lat)
                    const lng = Number(data.lng)
                    const label = encodeURIComponent(data.name || 'Business')
                    const url =
                      Platform.OS === 'ios'
                        ? `http://maps.apple.com/?ll=${lat},${lng}&q=${label}`
                        : `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
                    Linking.openURL(url)
                  }}
                  style={{ height: 220, borderRadius: radii.lg, overflow: 'hidden', margin: spacing.md }}
                >
                  {hasCoords ? (
                    <MapView
                      style={{ flex: 1 }}
                      initialRegion={{
                        latitude: Number(data.lat),
                        longitude: Number(data.lng),
                        latitudeDelta: 0.08,
                        longitudeDelta: 0.08,
                      }}
                      scrollEnabled={false}
                      zoomEnabled={false}
                      pitchEnabled={false}
                      rotateEnabled={false}
                    >
                      <Marker
                        coordinate={{ latitude: Number(data.lat), longitude: Number(data.lng) }}
                        title={data.name}
                      />
                    </MapView>
                  ) : (
                    <View style={styles.mapPlaceholder}>
                      <Text style={styles.meta}>Location coming soon.</Text>
                    </View>
                  )}
                </Pressable>
              </GlassCard>
            </>
          )}
        </ScrollView>
      </ImageBackground>

      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setModalVisible(false)} />
          <View style={styles.modalContent} pointerEvents="box-none">
            <FlatList
              data={images}
              horizontal
              pagingEnabled
              initialScrollIndex={modalIndex}
              getItemLayout={(_, index) => ({ length: screenWidth, offset: screenWidth * index, index })}
              keyExtractor={(uri, idx) => `${uri}-modal-${idx}`}
              renderItem={({ item }) => <Image source={{ uri: item }} style={styles.modalImage} />}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl * 1.5,
  },
  heroWrap: {
    position: 'relative',
  },
  hero: {
    width: '100%',
    height: 220,
    borderRadius: radii.xl,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLetter: {
    color: colors.text,
    fontSize: 40,
    fontWeight: '800',
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.premiumSoft,
    color: colors.text,
    fontWeight: '700',
  },
  card: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  meta: {
    color: colors.textDim,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  contactChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  bodyText: {
    color: colors.text,
    lineHeight: 20,
  },
  galleryImg: {
    width: 180,
    height: 120,
    borderRadius: radii.md,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  callButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
  },
  callText: {
    color: '#0b1021',
    fontWeight: '800',
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
  },
  modalContent: {
    alignItems: 'center',
  },
  modalImage: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height * 0.6,
    resizeMode: 'contain',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  backArrow: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  backText: {
    color: colors.text,
    fontWeight: '700',
  },
  error: {
    color: '#f87171',
  },
})

