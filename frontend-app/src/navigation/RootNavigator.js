import { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useAuthStore } from '../stores/authStore'
import LoginScreen  from '../screens/auth/LoginScreen'
import TabNavigator from './TabNavigator'

const Stack = createNativeStackNavigator()

export default function RootNavigator() {
  const { isLoggedIn, init } = useAuthStore()

  useEffect(() => { init() }, [])

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn
          ? <Stack.Screen name="Main" component={TabNavigator} />
          : <Stack.Screen name="Login" component={LoginScreen} />
        }
      </Stack.Navigator>
    </NavigationContainer>
  )
}
