import { Navigate, Outlet } from 'react-router-dom'
import { authApi } from '../lib/auth'

export default function PrivateRoute() {
  if (!authApi.isLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}
