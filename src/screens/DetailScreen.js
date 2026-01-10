import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native'
import { useRoute } from '@react-navigation/native'
import { useBusiness } from '../hooks/useBusiness'
import { colors, spacing } from '../theme/tokens'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function DetailScreen() {
  const route = useRoute()
  const { id } = route.params || {}
  const { data, isLoading, isError } = useBusiness(id)

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        {isLoading && <ActivityIndicator color={colors.accent} />}
        {isError && <Text style={styles.error}>Could not load business.</Text>}
        {data && (
          <>
            {data.heroImage ? (
              <Image source={{ uri: data.heroImage }} style={styles.hero} />
            ) : (
              <View style={[styles.hero, styles.heroPlaceholder]}>
                <Text style={styles.heroLetter}>{(data.name || '?')[0]}</Text>
              </View>
            )}
            <Text style={styles.title}>{data.name}</Text>
            <Text style={styles.meta}>{data.category}</Text>
            <Text style={styles.meta}>
              {[data.city, data.provinceOrState, data.country].filter(Boolean).join(', ')}
            </Text>
            {data.phone && <Text style={styles.meta}>📞 {data.phone}</Text>}
            {data.website && <Text style={styles.meta}>🔗 {data.website}</Text>}
            {data.subscription === 'PREMIUM' && <Text style={styles.premium}>Premium</Text>}
          </>
        )}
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
    padding: spacing.lg,
    gap: spacing.sm,
  },
  hero: {
    width: '100%',
    height: 200,
    borderRadius: spacing.md,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginBottom: spacing.md,
  },
  heroPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLetter: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '800',
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  meta: {
    color: colors.textDim,
  },
  premium: {
    color: colors.premium,
    fontWeight: '700',
  },
  error: {
    color: '#f87171',
  },
})

