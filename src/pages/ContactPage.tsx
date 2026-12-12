import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { getErrorMessage } from '@/api/errors'
import { useAuth } from '@/features/auth/AuthContext'
import { FormMessage, SubmitButton, TextAreaField, TextField } from '@/features/auth/ui'
import { useLocale } from '@/features/locale/LocaleContext'
import { useContactUs } from '@/hooks/api/useSharedApi'

const MESSAGE_MAX = 2000
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Contact us: name, email, an optional subject and the message, sent to the dashboard's contact
 * messages (and its bell). A signed-in reader's name and email are filled in.
 */
export default function ContactPage() {
  const { t } = useLocale()
  const { user } = useAuth()
  const send = useContactUs()
  // null = untouched, so the reader's own name and email show until they edit them
  const [name, setName] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [tried, setTried] = useState(false)

  const nameValue = name ?? user?.name ?? ''
  const emailValue = email ?? user?.email ?? ''
  const errors = {
    name: nameValue.trim() ? null : t('auth.required'),
    email: !emailValue.trim() ? t('auth.required') : EMAIL.test(emailValue.trim()) ? null : t('contact.emailInvalid'),
    message: message.trim() ? null : t('auth.required'),
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setTried(true)
    if (errors.name || errors.email || errors.message) return
    send.mutate(
      { name: nameValue.trim(), email: emailValue.trim(), subject: subject.trim() || null, message: message.trim() },
      {
        onSuccess: () => {
          setSubject('')
          setMessage('')
          setTried(false)
        },
      },
    )
  }

  return (
    <div className="mx-auto max-w-[44rem] px-5 pb-24 pt-10 sm:px-10 sm:pt-14">
      <h1 className="text-center text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.25]">{t('contact.title')}</h1>
      <p className="mx-auto mt-3 max-w-[34rem] text-pretty text-center text-[1.0625rem] leading-relaxed text-ink-soft">{t('contact.lead')}</p>
      <p className="mt-2 text-center text-[0.9375rem] text-ink-soft">
        {t('contact.faqHint')}{' '}
        <Link to="/faq" className="font-medium text-accent underline-offset-4 hover:underline">
          {t('faq.title')}
        </Link>
      </p>

      <div className="mt-9 rounded-[14px] border border-rule-strong bg-paper p-5 sm:p-8">
        {send.isSuccess ? (
          <div className="flex flex-col items-start gap-5">
            <FormMessage tone="status">{send.data.message}</FormMessage>
            <button type="button" onClick={() => send.reset()} className="cursor-pointer text-[0.9375rem] font-medium text-accent underline-offset-4 hover:underline">
              {t('contact.another')}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label={t('auth.name')}
                autoComplete="name"
                maxLength={255}
                value={nameValue}
                onChange={(e) => setName(e.target.value)}
                error={tried ? errors.name : null}
                disabled={send.isPending}
              />
              <TextField
                label={t('auth.email')}
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={255}
                value={emailValue}
                onChange={(e) => setEmail(e.target.value)}
                error={tried ? errors.email : null}
                disabled={send.isPending}
              />
            </div>
            <TextField label={t('contact.subject')} maxLength={255} value={subject} onChange={(e) => setSubject(e.target.value)} disabled={send.isPending} />
            <TextAreaField
              label={t('contact.message')}
              rows={6}
              maxLength={MESSAGE_MAX}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={tried ? errors.message : null}
              hint={`${message.length} / ${MESSAGE_MAX}`}
              disabled={send.isPending}
            />
            {send.isError && <FormMessage tone="alert">{getErrorMessage(send.error)}</FormMessage>}
            <div className="sm:w-56">
              <SubmitButton pending={send.isPending} label={t('contact.send')} pendingLabel={t('contact.sending')} />
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
