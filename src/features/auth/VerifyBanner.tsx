import { useEffect, useState } from 'react'
import { ApiError } from '@/api/errors'
import { useLocale } from '@/features/locale/LocaleContext'
import { useResendVerification } from '@/hooks/api/useAuthApi'
import { useAuth } from './AuthContext'

const DISMISS_KEY = 'tech_hub.verify_banner_dismissed'
/** The API allows two resends a minute; wait before offering another */
const COOLDOWN_SECONDS = 60

/** A thin band under the masthead until the reader confirms their email. */
export function VerifyBanner() {
  const { t } = useLocale()
  const { user } = useAuth()
  const resend = useResendVerification()
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem(DISMISS_KEY) === '1')
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const id = window.setTimeout(() => setCooldown((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [cooldown])

  if (!user || user.email_verified || dismissed) return null

  function send() {
    resend.mutate(undefined, {
      onSuccess: () => setCooldown(COOLDOWN_SECONDS),
      onError: (error) => {
        if (error instanceof ApiError && error.status === 429) setCooldown(COOLDOWN_SECONDS)
      },
    })
  }

  return (
    <div className="border-b border-rule-strong bg-wash">
      <div className="mx-auto flex max-w-[80rem] flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3 text-[0.875rem] sm:px-10">
        <p className="min-w-0 flex-1">{t('banner.unverified')}</p>
        <div className="flex items-center gap-4">
          {resend.isSuccess && cooldown > 0 ? (
            <p role="status" className="text-accent-deep">
              {t('banner.sent')}
            </p>
          ) : (
            <button
              type="button"
              onClick={send}
              disabled={resend.isPending || cooldown > 0}
              className="cursor-pointer font-medium underline disabled:cursor-not-allowed disabled:text-ink-soft disabled:no-underline"
            >
              {resend.isPending ? t('banner.sending') : cooldown > 0 ? <span className="tabular">{`${t('banner.resend')} (${cooldown})`}</span> : t('banner.resend')}
            </button>
          )}
          <button
            type="button"
            aria-label={t('banner.dismiss')}
            onClick={() => {
              sessionStorage.setItem(DISMISS_KEY, '1')
              setDismissed(true)
            }}
            className="-m-2 cursor-pointer p-2 text-ink-soft transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
