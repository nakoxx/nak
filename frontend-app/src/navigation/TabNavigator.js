import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text } from 'react-native'
import HomeScreen   from '../screens/home/HomeScreen'
import SearchScreen from '../screens/search/SearchScreen'
import CartScreen   from '../screens/cart/CartScreen'
import MypageScreen from '../screens/mypage/MypageScreen'

const Tab = createBottomTabNavigator()

const TABS = [
  { name: 'Home',   component: HomeScreen,   label: '홈',     icon: '🏠' },
  { name: 'Search', component: SearchScreen, label: '검색',   icon: '🔍' },
  { name: 'Cart',   component: CartScreen,   label: '장바구니', icon: '🛒' },
  { name: 'Mypage', component: MypageScreen, label: '마이페이지', icon: '👤' },
]

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle:      { backgroundColor: '#009688' },
        headerTintColor:  '#fff',
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor:   '#009688',
        tabBarInactiveTintColor: '#aaa',
        tabBarIcon: ({ focused }) => {
          const tab = TABS.find(t => t.name === route.name)
          return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{tab?.icon}</Text>
        },
      })}
    >
      {TABS.map(({ name, component, label }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{ title: label }}
        />
      ))}
    </Tab.Navigator>
  )
}
