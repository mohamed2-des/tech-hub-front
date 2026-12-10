import { useId, useState, type FormEvent } from 'react'
import { getErrorMessage } from '@/api/errors'
import { useLocale } from '@/features/locale/LocaleContext'

/** Mirrors Comment::BODY_MIN / BODY_MAX on the backend. */
const BODY_MIN = 2
const BODY_MAX = 2000

interface CommentComposerProps {
  placeholder: string
  submitLabel: string
  onSubmit: (body: string) => Promise<unknown>
  initial?: string
  onCancel?: () => void
  autoFocus?: boolean
  compact?: boolean
}

/** A textarea with one submit pill; used for new comments, replies and edits. */
export function CommentComposer({ placeholder, submitLabel, onSubmit, initial = '', onCancel, autoFocus, compact }: CommentComposerProps) {
  const { t } = useLocale()
  const id = useId()
  const [body, setBody] = useState(initial)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const trimmed = body.trim()
  const ready = trimmed.length >= BODY_MIN && trimmed !== initial.trim()

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!ready || pending) return
    setPending(true)
    setError(null)
    try {
      await onSubmit(trimmed)
      setBody('')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={id} className="sr-only">
        {t('comments.label')}
      </label>
      <textarea
        id={id}
        dir="auto"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder={placeholder}
        rows={compact ? 2 : 3}
        maxLength={BODY_MAX}
        autoFocus={autoFocus}
        disabled={pending}
        aria-invalid={error ? true : undefined}
        className="block w-full resize-y rounded-[10px] border border-rule-strong bg-paper px-4 py-3 font-serif text-[1rem] leading-[1.8] text-ink placeholder:text-ink-soft focus:outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-70"
      />
      {error && (
        <p role="alert" className="mt-2 text-[0.8125rem] text-[#a33a3a]">
          {error}
        </p>
      )}
      <div className="mt-3 flex items-center gap-4">
        <button
          type="submit"
          disabled={!ready || pending}
          className="inline-flex h-9 cursor-pointer items-center rounded-full bg-button px-5 text-sm text-paper transition-colors duration-200 hover:bg-button-deep disabled:cursor-not-allowed disabled:opacity-40"
        >
          {pending ? t('comments.publishing') : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cursor-pointer text-sm text-ink-soft underline hover:text-ink">
            {t('cancel')}
          </button>
        )}
        {body.length > BODY_MAX * 0.9 && <span className="tabular ms-auto text-[0.75rem] text-ink-soft">{`${body.length}/${BODY_MAX}`}</span>}
      </div>
    </form>
  )
}
