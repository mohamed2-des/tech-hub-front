import { useId, useState, type FormEvent } from 'react'
import { getErrorMessage } from '@/api/errors'
import { useLocale } from '@/features/locale/LocaleContext'
import { useReportComment } from '@/hooks/api/useCommentsApi'
import type { MessageKey } from '@/lib/i18n'
import { CommentReportReason } from '@/types/enums'

const REASONS: { value: CommentReportReason; label: MessageKey }[] = [
  { value: CommentReportReason.SPAM, label: 'report.spam' },
  { value: CommentReportReason.ABUSE, label: 'report.abuse' },
  { value: CommentReportReason.INAPPROPRIATE, label: 'report.inappropriate' },
  { value: CommentReportReason.MISLEADING, label: 'report.misleading' },
  { value: CommentReportReason.OTHER, label: 'report.other' },
]

/** Inline report: pick a reason, add an optional note; thanks the reader once sent. */
export function ReportForm({ commentId, onClose }: { commentId: number; onClose: () => void }) {
  const { t } = useLocale()
  const report = useReportComment()
  const [reason, setReason] = useState<CommentReportReason | null>(null)
  const [note, setNote] = useState('')
  const titleId = useId()
  const noteId = useId()

  function submit(e: FormEvent) {
    e.preventDefault()
    if (reason === null) return
    report.mutate({ id: commentId, payload: { reason, note: note.trim() || undefined } })
  }

  if (report.isSuccess) {
    return (
      <p role="status" className="mt-3 rounded-[10px] bg-ok-wash px-4 py-3 text-[0.875rem] text-ok">
        {t('report.thanks')}
      </p>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mt-3 rounded-[10px] border border-rule-strong p-4">
      <p id={titleId} className="text-[0.9375rem] font-medium">
        {t('report.title')}
      </p>
      <div role="radiogroup" aria-labelledby={titleId} className="mt-3 flex flex-col gap-2">
        {REASONS.map((option) => (
          <label key={option.value} className="flex cursor-pointer items-center gap-3 text-[0.9375rem]">
            <input
              type="radio"
              name={`reason-${commentId}`}
              checked={reason === option.value}
              onChange={() => setReason(option.value)}
              className="h-4 w-4 accent-accent"
            />
            {t(option.label)}
          </label>
        ))}
      </div>
      <label htmlFor={noteId} className="mt-4 block text-[0.8125rem] font-medium">
        {t('report.note')}
      </label>
      <textarea
        id={noteId}
        dir="auto"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        maxLength={500}
        className="mt-2 block w-full rounded-[10px] border border-rule-strong px-3 py-2 text-[0.9375rem] focus:outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
      {report.isError && (
        <p role="alert" className="mt-2 text-[0.8125rem] text-[#a33a3a]">
          {getErrorMessage(report.error)}
        </p>
      )}
      <div className="mt-4 flex items-center gap-4">
        <button
          type="submit"
          disabled={reason === null || report.isPending}
          className="inline-flex h-9 cursor-pointer items-center rounded-full bg-button px-5 text-sm text-paper transition-colors duration-200 hover:bg-button-deep disabled:cursor-not-allowed disabled:opacity-40"
        >
          {report.isPending ? t('report.sending') : t('report.submit')}
        </button>
        <button type="button" onClick={onClose} className="cursor-pointer text-sm text-ink-soft underline hover:text-ink">
          {t('cancel')}
        </button>
      </div>
    </form>
  )
}
