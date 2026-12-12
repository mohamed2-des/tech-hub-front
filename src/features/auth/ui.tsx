import { useId, useState, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { authService } from '@/api/services/auth.service'
import { WithBrand } from '@/features/landing/parts'
import { useLocale } from '@/features/locale/LocaleContext'

/** The quiet single column every auth page sits in: title, one lead line, the form. */
export function AuthShell({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-[26rem] px-5 pb-24 pt-14 sm:pt-20">
      <h1 className="text-balance text-[clamp(2rem,5vw,2.5rem)] font-bold leading-[1.25]">
        <WithBrand text={title} />
      </h1>
      {lead && <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-soft">{lead}</p>}
      <div className="mt-9">{children}</div>
    </section>
  )
}

const FIELD_CLASS =
  'h-11 w-full rounded-full border border-rule-strong bg-paper px-4 text-[0.95rem] text-ink placeholder:text-ink-soft transition-colors focus:outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-70 aria-[invalid=true]:border-alert'

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string
  hint?: string
  /** Shown under the field and announced; also marks the field invalid */
  error?: string | null
}

/** Label above, pill input, then a hint or an error line. Emails and URLs stay LTR inside the RTL page. */
export function TextField({ label, hint, error, type = 'text', className = '', ...input }: FieldProps) {
  const id = useId()
  const noteId = `${id}-note`
  const ltr = type === 'email' || type === 'url'
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.875rem] font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        dir={ltr ? 'ltr' : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? noteId : undefined}
        className={`${FIELD_CLASS} mt-2 ${ltr ? 'rtl:text-right' : ''}`}
        {...input}
      />
      <FieldNote id={noteId} hint={hint} error={error} />
    </div>
  )
}

/** Password field with a show/hide toggle inside the pill. */
export function PasswordField({ label, hint, error, className = '', ...input }: Omit<FieldProps, 'type'>) {
  const { t } = useLocale()
  const id = useId()
  const noteId = `${id}-note`
  const [visible, setVisible] = useState(false)
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.875rem] font-medium">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          dir="ltr"
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? noteId : undefined}
          className={`${FIELD_CLASS} pe-12 rtl:text-right`}
          {...input}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t('auth.hidePassword') : t('auth.showPassword')}
          aria-pressed={visible}
          className="absolute inset-y-0 end-1 flex w-10 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:text-ink"
        >
          <EyeIcon off={visible} />
        </button>
      </div>
      <FieldNote id={noteId} hint={hint} error={error} />
    </div>
  )
}

interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  label: string
  hint?: string
  error?: string | null
}

/** The multi-line sibling of TextField: label above, rounded box, then a hint or an error line. */
export function TextAreaField({ label, hint, error, className = '', ...input }: TextAreaProps) {
  const id = useId()
  const noteId = `${id}-note`
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.875rem] font-medium">
        {label}
      </label>
      <textarea
        id={id}
        dir="auto"
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? noteId : undefined}
        className="mt-2 block min-h-36 w-full resize-y rounded-[14px] border border-rule-strong bg-paper px-4 py-3 text-[0.95rem] leading-relaxed text-ink transition-colors placeholder:text-ink-soft focus:outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-70 aria-[invalid=true]:border-alert"
        {...input}
      />
      <FieldNote id={noteId} hint={hint} error={error} />
    </div>
  )
}

function FieldNote({ id, hint, error }: { id: string; hint?: string; error?: string | null }) {
  if (error) {
    return (
      <p id={id} className="mt-2 text-[0.8125rem] leading-relaxed text-alert">
        {error}
      </p>
    )
  }
  if (hint) {
    return (
      <p id={id} className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">
        {hint}
      </p>
    )
  }
  return null
}

/** Full-width black pill; shows its pending label while the request runs. */
export function SubmitButton({ pending, label, pendingLabel }: { pending: boolean; label: string; pendingLabel: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-button px-6 text-[0.95rem] text-cream transition-colors duration-200 hover:bg-button-deep disabled:cursor-wait disabled:opacity-80"
    >
      {pending ? pendingLabel : label}
    </button>
  )
}

/** Outline pill that leaves the SPA for Google (via the API, which redirects). */
export function GoogleButton() {
  const { t } = useLocale()
  return (
    <a
      href={authService.googleRedirectUrl()}
      className="flex h-11 w-full items-center justify-center gap-3 rounded-full border border-ink px-6 text-[0.95rem] transition-colors duration-200 hover:bg-wash"
    >
      <GoogleMark />
      {t('auth.google')}
    </a>
  )
}

/** A hairline with "or" in the middle, between Google and the email form. */
export function OrDivider() {
  const { t } = useLocale()
  return (
    <div className="my-7 flex items-center gap-4 text-[0.8125rem] text-ink-soft" role="separator">
      <span className="h-px flex-1 bg-rule-strong" />
      {t('auth.or')}
      <span className="h-px flex-1 bg-rule-strong" />
    </div>
  )
}

/** One message line for the whole form: an alert for failures, a status for confirmations. */
export function FormMessage({ tone, children }: { tone: 'alert' | 'status'; children: ReactNode }) {
  return (
    <p
      role={tone}
      className={`rounded-[10px] px-4 py-3 text-[0.875rem] leading-relaxed ${tone === 'alert' ? 'bg-alert-wash text-alert-deep' : 'bg-ok-wash text-ok'}`}
    >
      {children}
    </p>
  )
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.75" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  )
}

/** Google's "G" mark, as its sign-in branding guidelines require next to "Continue with Google". */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-[1.125rem] w-[1.125rem] shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}
