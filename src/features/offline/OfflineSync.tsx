import { useEffect } from 'react'
import { useAuth } from '@/features/auth/AuthContext'
import { scheduleLibrarySync } from '@/lib/offline/savedArticles'
import { useOnlineStatus } from './useOnlineStatus'

/**
 * Keeps the device's saved copies in step with My Library: on start with a signed-in reader and
 * whenever the connection returns. Saves and unsaves request a sync from their own hooks.
 */
export function OfflineSync() {
  const { user } = useAuth()
  const online = useOnlineStatus()
  const userId = user?.id

  useEffect(() => {
    if (userId && online) scheduleLibrarySync(userId)
  }, [userId, online])

  return null
}
