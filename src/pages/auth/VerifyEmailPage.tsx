import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { AuthShell, FormMessage } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useResendVerification, useVerifyEmail } from '@/hooks/api/useAuthApi'
import { getErrorMessage } from '@/api/errors'

/** Opened from the confirmation email: /verify-email?id&hash&expires&signature */
export default function VerifyEmailPage() {
  const { t } = useLocale()
  const { isAuthenticated } = useAuth()
  const [params] = useSearchParams()
  const verify = useVerifyEmail()
  const resend = useResendVerification()
  const started = useRef(false)

  const link = {
    id: params.get('id') ?? '',
    hash: params.get('hash') ?? '',
    expires: params.get('expires') ?? '',
    signature: params.get('signature') ?? '',
  }
  const complete = Object.values(link).every(Boolean)

  // Run once, even under StrictMode's double effect
  useEffect(() => {
    if (!complete || started.current) return
    started.current = true
    verify.mutate(link)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complete])

  if (complete && (verify.isPending || verify.isIdle)) {
    return (
      <AuthShell title={t('verify.checking')}>
        <p role="status" className="sr-only">
          {t('verify.checking')}
        </p>
      </AuthShell>
    )
  }

  if (verify.isSuccess) {
    return (
      <AuthShell title={t('verify.successTitle')} lead={t('verify.successBody')}>
        <Link to="/" className="inline-flex rounded-full bg-button px-6 py-2.5 text-cream transition-colors duration-200 hover:bg-button-deep">
          {t('hero.cta')}
        </Link>
      </AuthShell>
    )
  }

  return (
    <AuthShell title={t('verify.failTitle')} lead={t('verify.failBody')}>
      {isAuthenticated ? (
        <div className="flex flex-col items-start gap-4">
          {resend.isSuccess ? (
            <FormMessage tone="status">{resend.data.message}</FormMessage>
          ) : (
            <button
              type="button"
              onClick={() => resend.mutate()}
              disabled={resend.isPending}
              className="cursor-pointer rounded-full bg-button px-6 py-2.5 text-cream transition-colors duration-200 hover:bg-button-deep disabled:cursor-wait disabled:opacity-80"
            >
              {resend.isPending ? t('banner.sending') : t('verify.resend')}
            </button>
          )}
          {resend.isError && <FormMessage tone="alert">{getErrorMessage(resend.error)}</FormMessage>}
        </div>
      ) : (
        <p className="text-[0.9375rem] text-ink-soft">
          <Link to="/login" className="font-medium text-ink underline">
            {t('signIn')}
          </Link>{' '}
          — {t('verify.signInToResend')}
        </p>
      )}
    </AuthShell>
  )
}
