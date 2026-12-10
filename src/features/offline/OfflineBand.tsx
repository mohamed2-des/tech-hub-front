import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useLocale } from '@/features/locale/LocaleContext'
import { useOnlineStatus } from './useOnlineStatus'

/** A thin band under the masthead while there is no connection, pointing to the saved copies. */
export function OfflineBand() {
  const { t } = useLocale()
  const { isAuthenticated } = useAuth()
  const online = useOnlineStatus()
  if (online) return null

  return (
    <div role="status" className="border-b border-rule-strong bg-wash">
      <p className="mx-auto max-w-[80rem] px-5 py-3 text-[0.875rem] sm:px-10">
        {t('offline.band')}{' '}
        {isAuthenticated && (
          <Link to="/library" className="font-medium underline">
            {t('offline.toLibrary')}
          </Link>
        )}
      </p>
    </div>
  )
}

/** Shown in place of content that needs the network (feed, search, an unsaved article). */
export function OfflineNotice({ message }: { message: string }) {
  const { t } = useLocale()
  const { isAuthenticated } = useAuth()
  return (
    <div role="alert" className="py-16">
      <p className="text-ink-soft">{message}</p>
      {isAuthenticated && (
        <Link
          to="/library"
          className="mt-5 inline-flex cursor-pointer rounded-full border border-ink px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-paper"
        >
          {t('offline.openLibrary')}
        </Link>
      )}
    </div>
  )
}
