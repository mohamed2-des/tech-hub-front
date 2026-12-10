import { useState } from 'react'
import { ReaderAvatar } from '@/features/auth/ReaderAvatar'
import { useInteractionGate } from '@/features/auth/useInteractionGate'
import { useLocale } from '@/features/locale/LocaleContext'
import { useCreateComment, useDeleteComment, useUpdateComment } from '@/hooks/api/useCommentsApi'
import { formatRelativeTime } from '@/lib/i18n'
import type { Comment } from '@/types/models'
import { CommentComposer } from './CommentComposer'
import { ReportForm } from './ReportForm'

type Mode = 'idle' | 'reply' | 'edit' | 'confirm-delete' | 'report'

/** One comment with its actions; top-level comments also render their replies, indented once. */
export function CommentItem({ comment, slug }: { comment: Comment; slug: string }) {
  const { t, locale } = useLocale()
  const { guard } = useInteractionGate()
  const [mode, setMode] = useState<Mode>('idle')
  const create = useCreateComment(slug)
  const update = useUpdateComment(slug)
  const remove = useDeleteComment(slug)
  const isReply = comment.parent_id !== null

  const name = comment.author?.name ?? t('comments.deletedReader')
  const textButton = 'cursor-pointer text-[0.8125rem] text-ink-soft transition-colors hover:text-ink'

  return (
    <li className={isReply ? 'mt-6' : 'border-b border-rule py-7 last:border-b-0'}>
      {comment.is_deleted ? (
        <p className="text-[0.9375rem] text-ink-soft">{t('comments.deleted')}</p>
      ) : (
        <article>
          <header className="flex items-center gap-3">
            <ReaderAvatar user={{ name, email: name, avatar: comment.author?.avatar ?? null }} />
            <div className="min-w-0 text-[0.875rem]">
              <bdi className="font-medium">{name}</bdi>
              <span className="ms-2 text-ink-soft">
                <time dateTime={comment.created_at}>{formatRelativeTime(comment.created_at, locale)}</time>
                {comment.edited && <span> · {t('comments.edited')}</span>}
              </span>
            </div>
          </header>

          {mode === 'edit' ? (
            <div className="mt-3">
              <CommentComposer
                placeholder={t('comments.placeholder')}
                submitLabel={t('comments.save')}
                initial={comment.body ?? ''}
                autoFocus
                compact
                onCancel={() => setMode('idle')}
                onSubmit={async (body) => {
                  await update.mutateAsync({ id: comment.id, body })
                  setMode('idle')
                }}
              />
            </div>
          ) : (
            <p dir="auto" className="mt-3 whitespace-pre-line break-words font-serif text-[1.0625rem] leading-[1.85]">
              {comment.body}
            </p>
          )}

          {mode !== 'edit' && (
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              {!isReply && (
                <button type="button" className={textButton} onClick={() => guard(() => setMode(mode === 'reply' ? 'idle' : 'reply'))}>
                  {t('comments.reply')}
                </button>
              )}
              {comment.can.edit && (
                <button type="button" className={textButton} onClick={() => setMode('edit')}>
                  {t('comments.edit')}
                </button>
              )}
              {comment.can.delete && (
                <button type="button" className={textButton} onClick={() => setMode('confirm-delete')}>
                  {t('comments.delete')}
                </button>
              )}
              {comment.can.report && (
                <button type="button" className={textButton} onClick={() => guard(() => setMode(mode === 'report' ? 'idle' : 'report'))}>
                  {t('report.action')}
                </button>
              )}
            </div>
          )}

          {mode === 'confirm-delete' && (
            <div role="alertdialog" aria-label={t('comments.deleteConfirm')} className="mt-3 flex flex-wrap items-center gap-4 rounded-[10px] bg-[#fbeceb] px-4 py-3 text-[0.875rem] text-[#8f2f2f]">
              <span>{t('comments.deleteConfirm')}</span>
              <button
                type="button"
                disabled={remove.isPending}
                onClick={() => remove.mutate(comment.id, { onSuccess: () => setMode('idle') })}
                className="cursor-pointer rounded-full bg-[#a33a3a] px-4 py-1.5 text-paper transition-colors hover:bg-[#8f2f2f] disabled:opacity-60"
              >
                {t('comments.delete')}
              </button>
              <button type="button" onClick={() => setMode('idle')} className="cursor-pointer underline">
                {t('cancel')}
              </button>
            </div>
          )}

          {mode === 'report' && <ReportForm commentId={comment.id} onClose={() => setMode('idle')} />}

          {mode === 'reply' && (
            <div className="mt-4 border-s border-rule-strong ps-5">
              <CommentComposer
                placeholder={t('comments.replyPlaceholder')}
                submitLabel={t('comments.reply')}
                autoFocus
                compact
                onCancel={() => setMode('idle')}
                onSubmit={async (body) => {
                  await create.mutateAsync({ body, parent_id: comment.id })
                  setMode('idle')
                }}
              />
            </div>
          )}
        </article>
      )}

      {!isReply && comment.replies && comment.replies.length > 0 && (
        <ul className="mt-2 border-s border-rule-strong ps-5">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} slug={slug} />
          ))}
        </ul>
      )}
    </li>
  )
}
