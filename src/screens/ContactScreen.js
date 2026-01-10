import { View, Text, StyleSheet } from 'react-native'

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Contact / Advertise placeholder</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
  },
  text: {
    color: '#e2e8f0',
    fontSize: 16,
  },
})

