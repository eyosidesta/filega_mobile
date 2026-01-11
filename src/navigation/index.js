import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { View, StyleSheet } from 'react-native'
import HomeScreen from '../screens/HomeScreen'
import MapScreen from '../screens/MapScreen'
import DetailScreen from '../screens/DetailScreen'
import PremiumScreen from '../screens/PremiumScreen'
import ContactScreen from '../screens/ContactScreen'
import DirectoryScreen from '../screens/DirectoryScreen'
import TabIcon from '../components/TabIcon'
import { colors } from '../theme/tokens'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function TabBarBackground() {
  return <View style={styles.tabBg} />
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarBackground: TabBarBackground,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textDim,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }) => <TabIcon name="home" color={color} focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Directory"
        component={DirectoryScreen}
        options={{
          tabBarIcon: ({ color, focused }) => <TabIcon name="grid" color={color} focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarIcon: ({ color, focused }) => <TabIcon name="map" color={color} focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Businesses"
        component={PremiumScreen}
        options={{
          tabBarIcon: ({ color, focused }) => <TabIcon name="list" color={color} focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          tabBarIcon: ({ color, focused }) => <TabIcon name="mail" color={color} focused={focused} />,
        }}
      />
    </Tab.Navigator>
  )
}

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'transparent',
    position: 'absolute',
    borderTopWidth: 0,
    elevation: 0,
    height: 64,
  },
  tabBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,20,25,0.75)',
    borderTopColor: 'rgba(255,255,255,0.12)',
    borderTopWidth: 1,
  },
})

