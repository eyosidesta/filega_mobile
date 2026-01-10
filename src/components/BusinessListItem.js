import { View, Text, StyleSheet, Pressable, Image, Platform } from 'react-native'
import { colors, radii, spacing } from '../theme/tokens'

export default function BusinessListItem({ item, onPress }) {
  const cover = item.heroImage || (item.images && item.images[0])
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.left}>
        {cover ? (
          <Image source={{ uri: cover }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={styles.placeholderText}>{(item.name || '?')[0]}</Text>
          </View>
        )}
      </View>
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>
            {item.name}
          </Text>
          {item.subscription === 'PREMIUM' && <Text style={styles.premium}>★ Premium</Text>}
        </View>
        <Text style={styles.meta} numberOfLines={1}>
          {item.category}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {[item.city, item.provinceOrState].filter(Boolean).join(', ')}
        </Text>
        <View style={styles.pills}>
          {item.phone ? <Text style={styles.pill}>{item.phone}</Text> : null}
          {item.website ? <Text style={styles.pill}>Website</Text> : null}
        </View>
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
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.sm,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      },
      android: {
        elevation: 4,
      },
    }),
  },
  pressed: {
    opacity: 0.9,
  },
  left: {
    width: 110,
    height: 110,
    borderRadius: radii.md,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  image: {
    width: '100%',
    height: '100%',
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
    flex: 1,
    gap: 6,
    justifyContent: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
  },
  meta: {
    color: colors.textDim,
    fontSize: 13,
  },
  premium: {
    color: colors.premium,
    fontWeight: '700',
    fontSize: 12,
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
    color: colors.text,
    fontSize: 12,
  },
})
