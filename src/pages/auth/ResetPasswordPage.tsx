import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { AuthShell, FormMessage, PasswordField, SubmitButton } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useResetPassword } from '@/hooks/api/useAuthApi'

const STRONG_ENOUGH = /^(?=.*\p{L})(?=.*\d).{8,}$/u

/** Opened from the emailed link: /reset-password?token=…&email=… */
export default function ResetPasswordPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const email = params.get('email') ?? ''
  const reset = useResetPassword()
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [checked, setChecked] = useState(false)

  const passwordError = !password ? t('auth.required') : !STRONG_ENOUGH.test(password) ? t('auth.passwordWeak') : null
  const confirmationError = confirmation !== password ? t('auth.passwordMismatch') : null

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setChecked(true)
    if (passwordError || confirmationError) return
    reset.mutate(
      { token, email, password, password_confirmation: confirmation },
      { onSuccess: (res) => navigate('/login', { replace: true, state: { notice: res.message } }) },
    )
  }

  if (!token || !email) {
    return (
      <AuthShell title={t('reset.title')}>
        <FormMessage tone="alert">{t('reset.brokenLink')}</FormMessage>
        <Link to="/forgot-password" className="mt-8 inline-block text-[0.9375rem] font-medium underline">
          {t('forgot.title')}
        </Link>
      </AuthShell>
    )
  }

  return (
    <AuthShell title={t('reset.title')} lead={t('reset.lead')}>
      <title>{`${t('reset.title')} · Tech Hub`}</title>
      <p className="-mt-4 mb-6 text-[0.9375rem] text-ink-soft">
        <bdi dir="ltr">{email}</bdi>
      </p>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <PasswordField
          label={t('reset.newPassword')}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          hint={t('auth.passwordHint')}
          error={checked ? passwordError : null}
          disabled={reset.isPending}
        />
        <PasswordField
          label={t('auth.passwordConfirm')}
          autoComplete="new-password"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          error={checked ? confirmationError : null}
          disabled={reset.isPending}
        />
        {reset.isError && <FormMessage tone="alert">{getErrorMessage(reset.error)}</FormMessage>}
        <SubmitButton pending={reset.isPending} label={t('reset.submit')} pendingLabel={t('reset.saving')} />
      </form>
    </AuthShell>
  )
}
