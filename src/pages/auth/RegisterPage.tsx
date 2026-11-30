import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { AuthShell, FormMessage, GoogleButton, OrDivider, PasswordField, SubmitButton, TextField } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useRegister } from '@/hooks/api/useAuthApi'

/** Mirrors the backend rule (8+ characters with a letter and a number) so most mistakes show before sending. */
const STRONG_ENOUGH = /^(?=.*\p{L})(?=.*\d).{8,}$/u

export default function RegisterPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const register = useRegister()
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' })
  const [checked, setChecked] = useState(false)

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const errors = {
    name: !form.name.trim() ? t('auth.required') : null,
    email: !form.email.trim() ? t('auth.required') : null,
    password: !form.password ? t('auth.required') : !STRONG_ENOUGH.test(form.password) ? t('auth.passwordWeak') : null,
    password_confirmation: form.password_confirmation !== form.password ? t('auth.passwordMismatch') : null,
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setChecked(true)
    if (Object.values(errors).some(Boolean)) return
    register.mutate(form, { onSuccess: () => navigate('/welcome/interests', { replace: true }) })
  }

  const show = (key: keyof typeof errors) => (checked ? errors[key] : null)

  return (
    <AuthShell title={t('auth.registerTitle')} lead={t('auth.registerLead')}>
      <title>{`${t('account.cta')} · Tech Hub`}</title>
      <GoogleButton />
      <OrDivider />

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <TextField label={t('auth.name')} autoComplete="name" maxLength={80} value={form.name} onChange={set('name')} error={show('name')} disabled={register.isPending} />
        <TextField
          label={t('auth.email')}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={form.email}
          onChange={set('email')}
          error={show('email')}
          disabled={register.isPending}
        />
        <PasswordField
          label={t('auth.password')}
          autoComplete="new-password"
          value={form.password}
          onChange={set('password')}
          hint={t('auth.passwordHint')}
          error={show('password')}
          disabled={register.isPending}
        />
        <PasswordField
          label={t('auth.passwordConfirm')}
          autoComplete="new-password"
          value={form.password_confirmation}
          onChange={set('password_confirmation')}
          error={show('password_confirmation')}
          disabled={register.isPending}
        />

        {register.isError && <FormMessage tone="alert">{getErrorMessage(register.error)}</FormMessage>}

        <SubmitButton pending={register.isPending} label={t('auth.registerSubmit')} pendingLabel={t('auth.registering')} />
      </form>

      <p className="mt-8 text-[0.9375rem] text-ink-soft">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="font-medium text-ink underline">
          {t('signIn')}
        </Link>
      </p>
    </AuthShell>
  )
}
