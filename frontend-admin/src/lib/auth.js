import axios from 'axios'
import { api } from './api'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
const TOKEN_KEY = 'access_token'
const USER_KEY  = 'auth_user'

export const authApi = {
  login: async (email, password) => {
    // 로그인은 토큰이 없으므로 axios 직접 호출
    const res = await axios.post(
      `${BASE_URL}/auth/login`,
      { email, password },
      { withCredentials: true },
    )
    const { access_token, name, role } = res.data
    localStorage.setItem(TOKEN_KEY, access_token)
    localStorage.setItem(USER_KEY, JSON.stringify({ name, role }))
    return res.data
  },

  logout: async () => {
    try {
      await api.post('/auth/logout')
    } finally {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    }
  },

  getToken:   () => localStorage.getItem(TOKEN_KEY),
  getUser:    () => { const r = localStorage.getItem(USER_KEY); return r ? JSON.parse(r) : null },
  isLoggedIn: () => !!localStorage.getItem(TOKEN_KEY),
}
