import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useLocale } from '@/features/locale/LocaleContext'
import { useCreateComment, useInfiniteComments } from '@/hooks/api/useCommentsApi'
import { CommentComposer } from './CommentComposer'
import { CommentItem } from './CommentItem'

/** The discussion under an article: composer (or the reason it is not offered), then the thread. */
export function CommentsSection({ slug, count }: { slug: string; count: number }) {
  const { t, locale } = useLocale()
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()
  const comments = useInfiniteComments(slug)
  const create = useCreateComment(slug)
  const items = comments.data?.pages.flatMap((page) => page.items) ?? []

  return (
    <section id="comments" aria-labelledby="comments-title" className="mt-16 scroll-mt-24">
      <h2 id="comments-title" className="text-[1.375rem] font-bold">
        {t('comments.title')}
        {count > 0 && <span className="tabular ms-2 font-normal text-ink-soft">({new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(count)})</span>}
      </h2>

      <div className="mt-6">
        {!isAuthenticated ? (
          <p className="rounded-[10px] bg-wash px-5 py-4 text-[0.9375rem] text-ink-soft">
            <Link to="/login" state={{ from: { ...location, hash: '#comments' } }} className="font-medium text-ink underline">
              {t('signIn')}
            </Link>{' '}
            — {t('comments.signIn')}
          </p>
        ) : user && !user.email_verified ? (
          <p className="rounded-[10px] bg-wash px-5 py-4 text-[0.9375rem] text-ink-soft">{t('comments.verify')}</p>
        ) : user ? (
          <CommentComposer placeholder={t('comments.placeholder')} submitLabel={t('comments.publish')} onSubmit={(body) => create.mutateAsync({ body })} />
        ) : null}
      </div>

      {comments.isPending ? (
        <p role="status" className="py-8 text-ink-soft">
          {t('feed.loading')}
        </p>
      ) : comments.isError ? (
        <p role="alert" className="py-8 text-ink-soft">
          {t('comments.error')}{' '}
          <button type="button" onClick={() => comments.refetch()} className="cursor-pointer underline">
            {t('retry')}
          </button>
        </p>
      ) : items.length === 0 ? (
        <p className="py-8 text-ink-soft">{t('comments.empty')}</p>
      ) : (
        <ul className="mt-4">
          {items.map((comment) => (
            <CommentItem key={comment.id} comment={comment} slug={slug} />
          ))}
        </ul>
      )}

      {comments.hasNextPage && (
        <div className="flex justify-center pt-6">
          <button
            type="button"
            onClick={() => comments.fetchNextPage()}
            disabled={comments.isFetchingNextPage}
            className="cursor-pointer rounded-full border border-ink px-6 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-paper disabled:cursor-wait disabled:opacity-60"
          >
            {comments.isFetchingNextPage ? t('feed.loading') : t('comments.more')}
          </button>
        </div>
      )}
    </section>
  )
}
