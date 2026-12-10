import { useInteractionGate } from '@/features/auth/useInteractionGate'
import { useLocale } from '@/features/locale/LocaleContext'
import { useToggleBookmark, useToggleLike } from '@/hooks/api/useEngagementApi'
import type { ArticleDetails } from '@/types/models'
import { BookmarkIcon, CommentIcon, HeartIcon } from './icons'
import { ShareMenu } from './ShareMenu'

const count = (n: number, locale: string) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(n)

/** Like · comments on the start side, save · share on the end side, between two hairlines. */
export function ArticleActions({ article }: { article: ArticleDetails }) {
  const { t, locale } = useLocale()
  const { guard, needsVerification } = useInteractionGate()
  const like = useToggleLike(article.slug)
  const bookmark = useToggleBookmark(article.slug)
  const liked = article.viewer?.liked ?? false
  const saved = article.viewer?.bookmarked ?? false

  return (
    <div>
      <div role="group" aria-label={t('actions.label')} className="flex items-center justify-between border-y border-rule py-3 text-ink-soft">
        <div className="flex items-center gap-6">
          <button
            type="button"
            aria-pressed={liked}
            aria-label={liked ? t('actions.unlike') : t('actions.like')}
            title={liked ? t('actions.unlike') : t('actions.like')}
            onClick={() => guard(() => like.mutate(!liked))}
            className={`-m-2 flex cursor-pointer items-center gap-1.5 p-2 transition-colors hover:text-ink ${liked ? 'text-signal hover:text-signal-deep' : ''}`}
          >
            <HeartIcon filled={liked} />
            {article.likes_count > 0 && <span className="tabular text-sm">{count(article.likes_count, locale)}</span>}
          </button>
          <a href="#comments" aria-label={t('actions.comments')} title={t('actions.comments')} className="-m-2 flex items-center gap-1.5 p-2 transition-colors hover:text-ink">
            <CommentIcon />
            {article.comments_count > 0 && <span className="tabular text-sm">{count(article.comments_count, locale)}</span>}
          </a>
        </div>
        <div className="flex items-center gap-6">
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? t('actions.unsave') : t('actions.save')}
            title={saved ? t('actions.unsave') : t('actions.save')}
            onClick={() => guard(() => bookmark.mutate(!saved))}
            className={`-m-2 flex cursor-pointer p-2 transition-colors hover:text-ink ${saved ? 'text-signal hover:text-signal-deep' : ''}`}
          >
            <BookmarkIcon filled={saved} />
          </button>
          <ShareMenu slug={article.slug} title={article.title} />
        </div>
      </div>
      {needsVerification && (
        <p role="status" className="mt-3 text-[0.875rem] text-ink-soft">
          {t('actions.verifyFirst')}
        </p>
      )}
    </div>
  )
}
