import { View, StyleSheet } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { colors } from '../theme/tokens'

const ICON_MAP = {
  home: 'home',
  grid: 'grid',
  map: 'map',
  list: 'list',
  mail: 'mail',
}

export default function TabIcon({ name, color, focused }) {
  return (
    <View style={[styles.wrap, focused && styles.focused]}>
      <Feather name={ICON_MAP[name] || 'circle'} size={22} color={color} />
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 12,
  },
  focused: {
    backgroundColor: colors.card,
  },
})
