import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInteractionGate } from '@/features/auth/useInteractionGate'
import { useLocale } from '@/features/locale/LocaleContext'
import { useToggleBookmark, useToggleLike } from '@/hooks/api/useEngagementApi'
import type { Article } from '@/types/models'
import { BookmarkIcon, CommentIcon, HeartIcon } from './icons'
import { ShareMenu } from './ShareMenu'

const count = (n: number, locale: string) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(n)

/**
 * A session card's own controls: like and comments at the start, save and share at the end.
 * Sits above the card's stretched link (relative z-10), so pressing a control never opens the article.
 */
export function CardActions({ article, tone = 'light' }: { article: Article; tone?: 'light' | 'dark' }) {
  const { t, locale } = useLocale()
  const { guard, needsVerification } = useInteractionGate()
  const like = useToggleLike(article.slug)
  const bookmark = useToggleBookmark(article.slug)
  const liked = article.viewer?.liked ?? false
  const saved = article.viewer?.bookmarked ?? false
  // Which icon pops: only the one just switched on, never every liked card on load
  const [pop, setPop] = useState<'like' | 'save' | null>(null)

  const idle = tone === 'dark' ? 'text-board-soft hover:text-cream' : 'text-ink-soft hover:text-ink'
  const on = tone === 'dark' ? 'text-cream' : 'text-signal'

  return (
    <div className="relative z-10">
      <div role="group" aria-label={t('actions.label')} className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-pressed={liked}
            onAnimationEnd={() => setPop(null)}
            aria-label={liked ? t('actions.unlike') : t('actions.like')}
            title={liked ? t('actions.unlike') : t('actions.like')}
            onClick={() =>
              guard(() => {
                if (!liked) setPop('like')
                like.mutate(!liked)
              })
            }
            className={`-m-2 flex cursor-pointer items-center gap-1.5 p-2 transition-colors duration-200 ${liked ? on : idle}`}
          >
            <HeartIcon filled={liked} className={`h-[1.15rem] w-[1.15rem] ${pop === 'like' ? 'icon-pop' : ''}`} />
            {article.likes_count > 0 && <span className="tabular text-[0.8125rem]">{count(article.likes_count, locale)}</span>}
          </button>
          <Link
            to={`/articles/${article.slug}#comments`}
            aria-label={t('actions.comments')}
            title={t('actions.comments')}
            className={`-m-2 flex items-center gap-1.5 p-2 transition-colors duration-200 ${idle}`}
          >
            <CommentIcon className="h-[1.15rem] w-[1.15rem]" />
            {article.comments_count > 0 && <span className="tabular text-[0.8125rem]">{count(article.comments_count, locale)}</span>}
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-pressed={saved}
            onAnimationEnd={() => setPop(null)}
            aria-label={saved ? t('actions.unsave') : t('actions.save')}
            title={saved ? t('actions.unsave') : t('actions.save')}
            onClick={() =>
              guard(() => {
                if (!saved) setPop('save')
                bookmark.mutate(!saved)
              })
            }
            className={`-m-2 flex cursor-pointer p-2 transition-colors duration-200 ${saved ? on : idle}`}
          >
            <BookmarkIcon filled={saved} className={`h-[1.15rem] w-[1.15rem] ${pop === 'save' ? 'icon-pop' : ''}`} />
          </button>
          <ShareMenu slug={article.slug} title={article.title} className={idle} />
        </div>
      </div>
      {needsVerification && (
        <p role="status" className={`mt-2 text-[0.8125rem] leading-relaxed ${tone === 'dark' ? 'text-board-soft' : 'text-ink-soft'}`}>
          {t('actions.verifyFirst')}
        </p>
      )}
    </div>
  )
}
