import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { AuthShell, FormMessage, SubmitButton, TextField } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useForgotPassword } from '@/hooks/api/useAuthApi'

export default function ForgotPasswordPage() {
  const { t } = useLocale()
  const forgot = useForgotPassword()
  const [email, setEmail] = useState('')
  const [missing, setMissing] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) {
      setMissing(true)
      return
    }
    forgot.mutate({ email })
  }

  return (
    <AuthShell title={t('forgot.title')} lead={t('forgot.lead')}>
      <title>{`${t('forgot.title')} · Tech Hub`}</title>
      {forgot.isSuccess ? (
        // The same answer whether or not the email exists
        <FormMessage tone="status">{forgot.data.message}</FormMessage>
      ) : (
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          <TextField
            label={t('auth.email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={missing && !email.trim() ? t('auth.required') : null}
            disabled={forgot.isPending}
          />
          {forgot.isError && <FormMessage tone="alert">{getErrorMessage(forgot.error)}</FormMessage>}
          <SubmitButton pending={forgot.isPending} label={t('forgot.submit')} pendingLabel={t('forgot.sending')} />
        </form>
      )}

      <Link to="/login" className="mt-8 inline-block text-[0.9375rem] font-medium underline">
        {t('forgot.back')}
      </Link>
    </AuthShell>
  )
}
