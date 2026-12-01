import { useCallback, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

/**
 * Wraps an interaction (like, save, comment, report): guests go to /login and come back,
 * readers who have not confirmed their email see `needsVerification` instead.
 */
export function useInteractionGate() {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [needsVerification, setNeedsVerification] = useState(false)

  const guard = useCallback(
    (run: () => void) => {
      if (!isAuthenticated) {
        navigate('/login', { state: { from: location } })
        return
      }
      // The profile is still loading: ignore the press rather than guess
      if (!user) return
      if (!user.email_verified) {
        setNeedsVerification(true)
        return
      }
      run()
    },
    [isAuthenticated, user, navigate, location],
  )

  return { guard, needsVerification, canInteract: !!user?.email_verified }
}
