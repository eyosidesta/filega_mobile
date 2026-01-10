import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useBusinesses } from '../hooks/useBusinesses'
import { colors, spacing } from '../theme/tokens'
import BusinessListItem from '../components/BusinessListItem'

export default function HomeScreen() {
  const { data = [], isLoading, isError } = useBusinesses()
  const navigation = useNavigation()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Featured & All Businesses</Text>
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
    color: '#f87171',
  },
  separator: {
    height: spacing.sm,
  },
})

