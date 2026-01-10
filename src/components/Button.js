import { Pressable, Text, StyleSheet } from 'react-native'
import { colors, radii, spacing } from '../theme/tokens'

export default function Button({ title, onPress, variant = 'primary', style }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.base, styles[variant], pressed && styles.pressed, style]}>
      <Text style={[styles.label, variant === 'secondary' && styles.labelSecondary]}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  primary: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderColor: colors.border,
  },
  label: {
    color: '#0b1021',
    fontWeight: '700',
  },
  labelSecondary: {
    color: colors.text,
  },
  pressed: {
    opacity: 0.85,
  },
})
