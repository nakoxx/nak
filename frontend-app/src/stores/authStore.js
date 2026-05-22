import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { api } from '../lib/api'

const TOKEN_KEY = 'access_token'
const USER_KEY  = 'auth_user'

export const useAuthStore = create((set) => ({
  user: null,
  isLoggedIn: false,

  init: async () => {
    const token = await AsyncStorage.getItem(TOKEN_KEY)
    const raw   = await AsyncStorage.getItem(USER_KEY)
    if (token && raw) {
      set({ isLoggedIn: true, user: JSON.parse(raw) })
    }
  },

  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    const { access_token, name, role } = data
    await AsyncStorage.setItem(TOKEN_KEY, access_token)
    await AsyncStorage.setItem(USER_KEY, JSON.stringify({ name, role }))
    set({ isLoggedIn: true, user: { name, role } })
  },

  logout: async () => {
    try { await api.post('/auth/logout') } catch {}
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY])
    set({ isLoggedIn: false, user: null })
  },
}))
