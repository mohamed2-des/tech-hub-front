import { useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'
import { useAuth } from './AuthContext'

const LOGIN_PATH = '/login'
const HOME_PATH = '/'

/** Wrap routes that need a signed-in reader; guests go to /login and come back after. */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const { t } = useLocale()
  const location = useLocation()

  if (isLoading) {
    return (
      <p role="status" className="mx-auto max-w-[26rem] px-5 py-24 text-ink-soft">
        {t('feed.loading')}
      </p>
    )
  }
  if (!isAuthenticated) return <Navigate to={LOGIN_PATH} replace state={{ from: location }} />
  return <Outlet />
}

/**
 * Wrap pages only guests should open (sign in, register, password reset). A reader who
 * arrives already signed in goes home; one who signs in on the page is left alone, so
 * the page can send them on (e.g. to pick interests after registering).
 */
export function GuestRoute() {
  const { isAuthenticated } = useAuth()
  // Captured once, on arrival: signing in on the page must not trigger this redirect
  const [arrivedSignedIn] = useState(isAuthenticated)
  if (arrivedSignedIn) return <Navigate to={HOME_PATH} replace />
  return <Outlet />
}
