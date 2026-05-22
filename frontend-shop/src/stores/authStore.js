import { create } from 'zustand'
import { api } from '@/lib/api'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
const TOKEN_KEY = 'shop_token'
const USER_KEY  = 'shop_user'

export const useAuthStore = create((set) => ({
  user:       JSON.parse(localStorage.getItem(USER_KEY) ?? 'null'),
  isLoggedIn: !!localStorage.getItem(TOKEN_KEY),

  login: async (email, password) => {
    const res = await axios.post(
      `${BASE_URL}/auth/login`,
      { email, password },
      { withCredentials: true },
    )
    const { access_token, name, role } = res.data
    localStorage.setItem(TOKEN_KEY, access_token)
    localStorage.setItem(USER_KEY, JSON.stringify({ name, role }))
    set({ isLoggedIn: true, user: { name, role } })
  },

  logout: async () => {
    try { await api.post('/auth/logout') } catch {}
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    set({ isLoggedIn: false, user: null })
  },
}))
