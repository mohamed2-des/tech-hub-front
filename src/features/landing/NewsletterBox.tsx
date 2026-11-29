import { useId, useState, type FormEvent } from 'react'
import { getErrorMessage } from '@/api/errors'
import { useLocale } from '@/features/locale/LocaleContext'
import { useSubscribeNewsletter } from '@/hooks/api/useWebApi'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Sidebar newsletter card: soft green panel, rounded field, black pill. */
export function NewsletterBox() {
  const { t } = useLocale()
  const subscribe = useSubscribeNewsletter()
  const [email, setEmail] = useState('')
  const [invalid, setInvalid] = useState(false)
  const inputId = useId()
  const messageId = useId()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setInvalid(true)
      return
    }
    setInvalid(false)
    subscribe.mutate({ email }, { onSuccess: () => setEmail('') })
  }

  const message = invalid
    ? { tone: 'alert' as const, text: t('newsletter.invalid') }
    : subscribe.isError
      ? { tone: 'alert' as const, text: getErrorMessage(subscribe.error) }
      : subscribe.isSuccess
        ? { tone: 'status' as const, text: t('newsletter.success') }
        : null

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="scroll-mt-24 rounded-md bg-[#e6f2e5] p-6">
      <h2 id="newsletter-title" className="font-serif text-[1.375rem] font-bold leading-snug">
        {t('newsletter.title')}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink">{t('newsletter.body')}</p>

      <form onSubmit={onSubmit} noValidate className="mt-5">
        <label htmlFor={inputId} className="block text-[0.8125rem] font-medium">
          {t('newsletter.label')}
        </label>
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (invalid) setInvalid(false)
          }}
          placeholder={t('newsletter.placeholder')}
          aria-invalid={invalid || subscribe.isError}
          aria-describedby={message ? messageId : undefined}
          disabled={subscribe.isPending}
          className="mt-2 h-11 w-full rounded-full border border-[#b9d6b7] bg-paper px-4 text-[0.95rem] text-ink placeholder:text-ink-soft focus:outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-70 aria-[invalid=true]:border-[#c94a4a] rtl:text-right"
        />
        <button
          type="submit"
          disabled={subscribe.isPending}
          className="mt-3 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-button px-5 text-sm text-white transition-colors duration-200 hover:bg-black disabled:cursor-wait disabled:opacity-80"
        >
          {subscribe.isPending ? t('newsletter.sending') : t('newsletter.submit')}
        </button>
        <p
          id={messageId}
          role={message?.tone === 'alert' ? 'alert' : 'status'}
          className={`mt-3 min-h-[1.25rem] text-[0.8125rem] leading-relaxed ${message?.tone === 'alert' ? 'text-[#a33a3a]' : 'text-accent-deep'}`}
        >
          {message?.text}
        </p>
      </form>
    </section>
  )
}
