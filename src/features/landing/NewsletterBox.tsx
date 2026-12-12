import { useId, useState, type FormEvent } from 'react'
import { getErrorMessage } from '@/api/errors'
import { useLocale } from '@/features/locale/LocaleContext'
import { useSubscribeNewsletter } from '@/hooks/api/useWebApi'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** The newsletter panel at the end of the home page. */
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
    <section id="newsletter" aria-labelledby="newsletter-title" className="scroll-mt-24 rounded-[14px] border border-rule-strong bg-wash">
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:items-center lg:gap-14">
        <div className="flex items-start gap-6">
          <EnvelopeDrawing />
          <div>
          <h2 id="newsletter-title" className="text-balance text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-[1.35]">
            {t('newsletter.title')}
          </h2>
          <p className="mt-2 max-w-[34rem] leading-relaxed text-ink-soft">{t('newsletter.body')}</p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <label htmlFor={inputId} className="block text-[0.875rem] font-medium">
            {t('newsletter.label')}
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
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
              className="h-12 min-w-0 flex-1 rounded-full border border-rule-strong bg-paper px-5 text-[0.95rem] text-ink placeholder:text-ink-soft focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-70 aria-[invalid=true]:border-signal rtl:text-right"
            />
            <button
              type="submit"
              disabled={subscribe.isPending}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-action px-7 text-[0.9375rem] font-medium text-cream transition-colors duration-200 hover:bg-action-deep disabled:cursor-wait disabled:opacity-80"
            >
              {subscribe.isPending ? t('newsletter.sending') : t('newsletter.submit')}
            </button>
          </div>
          <p id={messageId} role={message?.tone === 'alert' ? 'alert' : 'status'} className={`mt-3 min-h-[1.25rem] text-[0.875rem] font-medium leading-relaxed ${message?.tone === 'alert' ? 'text-signal' : 'text-ok'}`}>
            {message?.text}
          </p>
        </form>
      </div>
    </section>
  )
}

/** An open envelope with a printed sheet, in the site's line weight. */
function EnvelopeDrawing() {
  return (
    <svg viewBox="0 0 96 84" aria-hidden="true" className="hidden h-[5.25rem] w-24 shrink-0 text-ink sm:block" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 36 48 8l40 28v42H8Z" fill="var(--color-pill)" />
      <path d="M20 16h56v48H20Z" fill="var(--color-paper)" />
      <path d="M28 25h22v13H28Z" fill="var(--color-accent)" stroke="none" />
      <path d="M56 26h12M56 32h12M56 38h8M28 45h40" />
      <path d="M8 36 48 64l40-28v42H8Z" fill="var(--color-ground)" />
      <path d="m8 78 30-21M88 78 58 57" />
    </svg>
  )
}
