import { View, Text, StyleSheet, TextInput, ScrollView } from 'react-native'
import { colors, spacing, radii } from '../theme/tokens'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Contact Us</Text>
        <Text style={styles.subtitle}>We’ll get back to you soon.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <TextInput style={styles.input} placeholder="Your name" placeholderTextColor={colors.textDim} />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            keyboardType="email-address"
            placeholderTextColor={colors.textDim}
          />

          <Text style={styles.label}>Message</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="How can we help?"
            placeholderTextColor={colors.textDim}
            multiline
          />

          <Text style={[styles.title, { marginTop: spacing.lg }]}>Register Your Business</Text>
          <Text style={styles.subtitle}>Tell us about your business to get listed.</Text>

          <Text style={styles.label}>Business Name</Text>
          <TextInput style={styles.input} placeholder="Business name" placeholderTextColor={colors.textDim} />

          <Text style={styles.label}>Category</Text>
          <TextInput style={styles.input} placeholder="Category" placeholderTextColor={colors.textDim} />

          <Text style={styles.label}>Phone</Text>
          <TextInput style={styles.input} placeholder="Phone" placeholderTextColor={colors.textDim} />

          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="Business email" placeholderTextColor={colors.textDim} />

          <Text style={styles.label}>Address</Text>
          <TextInput style={styles.input} placeholder="Street, City, State" placeholderTextColor={colors.textDim} />

          <Text style={styles.label}>Website</Text>
          <TextInput style={styles.input} placeholder="https://example.com" placeholderTextColor={colors.textDim} />

          <View style={styles.button}>
            <Text style={styles.buttonText}>Send</Text>
          </View>
        </View>
      </ScrollView>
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
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textDim,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  label: {
    color: colors.textDim,
    fontSize: 13,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  textarea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    marginTop: spacing.md,
    backgroundColor: colors.accent,
    borderRadius: radii.full,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  buttonText: {
    color: '#0b1021',
    fontWeight: '700',
  },
})

