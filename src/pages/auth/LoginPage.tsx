import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, type Location } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { AuthShell, FormMessage, GoogleButton, OrDivider, PasswordField, SubmitButton, TextField } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useLogin } from '@/hooks/api/useAuthApi'

interface LoginState {
  from?: Location
  /** Confirmation carried over from another page (e.g. after a password reset) */
  notice?: string
}

export default function LoginPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const state = (useLocation().state ?? {}) as LoginState
  const login = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [missing, setMissing] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setMissing(true)
      return
    }
    login.mutate(
      { email, password },
      { onSuccess: () => navigate(state.from ? `${state.from.pathname}${state.from.search}` : '/', { replace: true }) },
    )
  }

  return (
    <AuthShell title={t('auth.signInTitle')} lead={t('auth.signInLead')}>
      <title>{`${t('signIn')} · Tech Hub`}</title>
      {state.notice && !login.isError && (
        <div className="mb-6">
          <FormMessage tone="status">{state.notice}</FormMessage>
        </div>
      )}

      <GoogleButton />
      <OrDivider />

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <TextField
          label={t('auth.email')}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={missing && !email.trim() ? t('auth.required') : null}
          disabled={login.isPending}
        />
        <div>
          <PasswordField
            label={t('auth.password')}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={missing && !password ? t('auth.required') : null}
            disabled={login.isPending}
          />
          <Link to="/forgot-password" className="mt-2 inline-block text-[0.8125rem] text-ink-soft underline hover:text-ink">
            {t('auth.forgotLink')}
          </Link>
        </div>

        {login.isError && <FormMessage tone="alert">{getErrorMessage(login.error)}</FormMessage>}

        <SubmitButton pending={login.isPending} label={t('signIn')} pendingLabel={t('auth.signingIn')} />
      </form>

      <p className="mt-8 text-[0.9375rem] text-ink-soft">
        {t('auth.noAccount')}{' '}
        <Link to="/register" state={state.from ? { from: state.from } : undefined} className="font-medium text-ink underline">
          {t('account.cta')}
        </Link>
      </p>
    </AuthShell>
  )
}
