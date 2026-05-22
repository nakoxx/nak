import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

export default function ProtectedRoute() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn)
  const location   = useLocation()

  return isLoggedIn
    ? <Outlet />
    : <Navigate to="/auth/login" state={{ from: location }} replace />
}
