import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useBusinesses } from '../hooks/useBusinesses'
import { colors, spacing, radii } from '../theme/tokens'
import BusinessListItem from '../components/BusinessListItem'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function PremiumScreen() {
  const { data = [], isLoading, isError } = useBusinesses()
  const navigation = useNavigation()

  const premium = data.filter((b) => b.subscription === 'PREMIUM')

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Businesses</Text>
          <Text style={styles.subtitle}>Glass list with filters</Text>
        </View>

        <View style={styles.filters}>
          <View style={styles.filterPill}>
            <Text style={styles.filterText}>All</Text>
          </View>
          <View style={styles.filterPill}>
            <Text style={styles.filterText}>Premium</Text>
          </View>
          <View style={styles.filterPill}>
            <Text style={styles.filterText}>US</Text>
          </View>
          <View style={styles.filterPill}>
            <Text style={styles.filterText}>Canada</Text>
          </View>
        </View>

        {isLoading && <ActivityIndicator color={colors.accent} />}
        {isError && <Text style={styles.error}>Could not load businesses.</Text>}
        {!isLoading && !isError && (
          <FlatList
            data={data}
            keyExtractor={(item) => String(item.id)}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <BusinessListItem item={item} onPress={() => navigation.navigate('Detail', { id: item.id })} />
            )}
            ListEmptyComponent={<Text style={styles.meta}>No businesses yet.</Text>}
          />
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
    padding: spacing.lg,
    backgroundColor: colors.bg,
    gap: spacing.md,
  },
  header: {
    gap: 4,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textDim,
    fontSize: 14,
  },
  error: {
    color: colors.danger,
  },
  meta: {
    color: colors.textDim,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  filterPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full || 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterText: {
    color: colors.text,
    fontWeight: '600',
  },
  separator: {
    height: spacing.sm,
  },
})

