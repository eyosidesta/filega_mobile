import { View, Text, StyleSheet, Pressable, Image } from 'react-native'
import { colors, radii, spacing } from '../theme/tokens'

export default function BusinessListItem({ item, onPress }) {
  const cover = item.heroImage || (item.images && item.images[0])
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {cover ? (
        <Image source={{ uri: cover }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>{(item.name || '?')[0]}</Text>
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.meta}>{item.category}</Text>
        <Text style={styles.meta}>{[item.city, item.provinceOrState].filter(Boolean).join(', ')}</Text>
        {item.subscription === 'PREMIUM' && <Text style={styles.premium}>Premium</Text>}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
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
  premium: {
    color: colors.premium,
    fontWeight: '700',
    marginTop: 4,
  },
})
