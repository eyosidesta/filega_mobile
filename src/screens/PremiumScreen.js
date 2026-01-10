import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useBusinesses } from '../hooks/useBusinesses'
import { colors, spacing } from '../theme/tokens'
import BusinessListItem from '../components/BusinessListItem'

export default function PremiumScreen() {
  const { data = [], isLoading, isError } = useBusinesses()
  const navigation = useNavigation()

  const premium = data.filter((b) => b.subscription === 'PREMIUM')

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Premium Businesses</Text>
      {isLoading && <ActivityIndicator color={colors.accent} />}
      {isError && <Text style={styles.error}>Could not load businesses.</Text>}
      {!isLoading && !isError && (
        <FlatList
          data={premium}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <BusinessListItem item={item} onPress={() => navigation.navigate('Detail', { id: item.id })} />
          )}
          ListEmptyComponent={<Text style={styles.meta}>No premium businesses yet.</Text>}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.bg,
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  error: {
    color: colors.danger,
  },
  meta: {
    color: colors.textDim,
  },
  separator: {
    height: spacing.sm,
  },
})

