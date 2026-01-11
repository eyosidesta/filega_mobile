import { View, Text, StyleSheet, FlatList, ActivityIndicator, ScrollView, ImageBackground, Pressable } from 'react-native'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { LinearGradient } from 'expo-linear-gradient'
import { StatusBar } from 'expo-status-bar'
import { useBusinesses } from '../hooks/useBusinesses'
import { colors, spacing, gradients, radii } from '../theme/tokens'
import BusinessListItem from '../components/BusinessListItem'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
  const { data = [], isLoading, isError } = useBusinesses()
  const navigation = useNavigation()
  const featureScrollRef = useRef(null)
  const [autoIndex, setAutoIndex] = useState(0)

  const featured = useMemo(() => data.filter((b) => b.subscription === 'PREMIUM').slice(0, 8), [data])
  const carousel = featured.length ? featured : data.slice(0, 8)

  useEffect(() => {
    if (carousel.length <= 1) return
    const CARD_WIDTH = 260
    const interval = setInterval(() => {
      setAutoIndex((prev) => {
        const next = (prev + 1) % carousel.length
        if (featureScrollRef.current) {
          featureScrollRef.current.scrollTo({ x: next * CARD_WIDTH, animated: true })
        }
        return next
      })
    }, 3500)
    return () => clearInterval(interval)
  }, [carousel.length])

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="light" translucent backgroundColor="transparent" />
      <View style={styles.container}>
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=60',
          }}
          style={styles.bg}
        >
          <LinearGradient colors={gradients.backdrop} style={styles.overlay} />
          <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>Hello there 👋</Text>
            <Text style={styles.heroTitle}>Discover Ethiopian businesses near you</Text>
            <View style={styles.searchBar}>
              <Text style={styles.searchPlaceholder}>Search businesses, categories, cities...</Text>
            </View>
            <View style={styles.quickChips}>
              {['Restaurants', 'Cafes', 'Hotels', 'Shopping'].map((label) => (
                <View key={label} style={styles.chip}>
                  <Text style={styles.chipText}>{label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Choice Places</Text>
            <Text style={styles.linkText}>See all</Text>
          </View>
          <ScrollView
            ref={featureScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featureRow}
            scrollEventThrottle={16}
            decelerationRate="fast"
            snapToInterval={260}
            snapToAlignment="start"
          >
            {carousel.map((item) => (
              <PressableCard
                key={item.id}
                item={item}
                onPress={() => navigation.navigate('Detail', { id: item.id })}
              />
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Businesses</Text>
            <Text style={styles.linkText}>Browse</Text>
          </View>

          {isLoading && <ActivityIndicator color={colors.accent} style={{ marginVertical: spacing.md }} />}
          {isError && <Text style={styles.error}>Could not load businesses.</Text>}
            {!isLoading && !isError && (
              <FlatList
                data={data}
                keyExtractor={(item) => String(item.id)}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                renderItem={({ item }) => (
                  <BusinessListItem item={item} onPress={() => navigation.navigate('Detail', { id: item.id })} />
                )}
                scrollEnabled={false}
              />
            )}
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  bg: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    gap: spacing.lg,
  },
  hero: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radii.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  eyebrow: {
    color: colors.textDim,
    fontSize: 14,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  searchBar: {
    marginTop: spacing.sm,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardStrong,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  searchPlaceholder: {
    color: colors.textDim,
  },
  quickChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  chipText: {
    color: colors.text,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  linkText: {
    color: colors.textDim,
    fontSize: 13,
  },
  error: {
    color: '#f87171',
  },
  separator: {
    height: spacing.sm,
  },
  featureRow: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
})

function PressableCard({ item, onPress }) {
  const cover = item.heroImage || (item.images && item.images[0])
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        cardStyles.card,
        pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] },
      ]}
    >
      <View style={cardStyles.imageWrap}>
        {cover ? (
          <ImageBackground source={{ uri: cover }} style={cardStyles.image}>
            {item.subscription === 'PREMIUM' && <Text style={cardStyles.badge}>Premium</Text>}
          </ImageBackground>
        ) : (
          <View style={[cardStyles.image, cardStyles.placeholder]}>
            <Text style={cardStyles.placeholderText}>{(item.name || '?')[0]}</Text>
          </View>
        )}
      </View>
      <View style={cardStyles.body}>
        <Text style={cardStyles.title} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={cardStyles.meta} numberOfLines={1}>
          {item.category}
        </Text>
        <Text style={cardStyles.meta} numberOfLines={1}>
          {[item.city, item.provinceOrState].filter(Boolean).join(', ')}
        </Text>
      </View>
    </Pressable>
  )
}

const cardStyles = StyleSheet.create({
  card: {
    width: 240,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  imageWrap: {
    height: 150,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  image: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
  },
  badge: {
    alignSelf: 'flex-start',
    margin: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.premiumSoft,
    color: colors.text,
    fontWeight: '700',
    fontSize: 12,
  },
  body: {
    padding: spacing.md,
    gap: 4,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  meta: {
    color: colors.textDim,
    fontSize: 13,
  },
})

