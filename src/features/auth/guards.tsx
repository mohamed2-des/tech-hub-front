import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

const LOGIN_PATH = '/login'
const HOME_PATH = '/'

/** Wrap routes that need a logged-in user. */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <div className="p-6 text-center text-gray-500">Loading…</div>
  if (!isAuthenticated) return <Navigate to={LOGIN_PATH} replace state={{ from: location }} />
  return <Outlet />
}

/** Wrap routes only guests should see (login, register). */
export function GuestRoute() {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to={HOME_PATH} replace />
  return <Outlet />
}
