import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getToken } from '../auth'

export default function ProtectedRoute() {
  const token = getToken()
  const location = useLocation()

  if (!token) {
    const redirectTo = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/login?redirect=${redirectTo}`} replace />
  }

  return <Outlet />
}

