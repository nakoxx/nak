import axios from 'axios'

const TOKEN_KEY = 'access_token'
const USER_KEY = 'auth_user'

export const authApi = {
  login: async (username, password) => {
    const res = await axios.post('http://localhost:8000/auth/login', { username, password })
    const { access_token, name, role } = res.data
    localStorage.setItem(TOKEN_KEY, access_token)
    localStorage.setItem(USER_KEY, JSON.stringify({ name, role }))
    return res.data
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },

  getToken: () => localStorage.getItem(TOKEN_KEY),

  getUser: () => {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  },

  isLoggedIn: () => !!localStorage.getItem(TOKEN_KEY),
}
