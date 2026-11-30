import { useEffect, useRef } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { AuthShell, FormMessage } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useGoogleExchange } from '@/hooks/api/useAuthApi'
import type { MessageKey } from '@/lib/i18n'

/** Error codes the API callback can send back instead of a code. */
const ERRORS: Record<string, MessageKey> = {
  google_failed: 'google.failed',
  google_no_email: 'google.noEmail',
  account_suspended: 'google.suspended',
}

/** Google → API callback → here with ?code (single use, 60 s) or ?error. */
export default function GoogleCallbackPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const exchange = useGoogleExchange()
  const started = useRef(false)
  const code = params.get('code')
  const error = params.get('error')

  // The code works once, so the exchange must not run twice under StrictMode
  useEffect(() => {
    if (!code || started.current) return
    started.current = true
    exchange.mutate(code, {
      onSuccess: (res) => navigate(res.data.is_new ? '/welcome/interests' : '/', { replace: true }),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code])

  const failure = error ? t(ERRORS[error] ?? 'google.failed') : exchange.isError ? getErrorMessage(exchange.error) : !code ? t('google.failed') : null

  if (!failure) {
    return (
      <AuthShell title={t('google.signingIn')}>
        <p role="status" className="sr-only">
          {t('google.signingIn')}
        </p>
      </AuthShell>
    )
  }

  return (
    <AuthShell title={t('signIn')}>
      <FormMessage tone="alert">{failure}</FormMessage>
      <Link to="/login" className="mt-8 inline-block text-[0.9375rem] font-medium underline">
        {t('forgot.back')}
      </Link>
    </AuthShell>
  )
}
