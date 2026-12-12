import { useLocale } from '@/features/locale/LocaleContext'
import { OfflineNotice } from '@/features/offline/OfflineBand'
import { useOnlineStatus } from '@/features/offline/useOnlineStatus'
import type { useInfiniteArticles } from '@/hooks/api/useWebApi'
import type { useInfiniteLibrary } from '@/hooks/api/useEngagementApi'
import type { Article } from '@/types/models'
import { ArticleCard, ArticleCardSkeleton } from './ArticleCard'
import { gridClass } from './grid'

interface StoryListProps {
  query: ReturnType<typeof useInfiniteArticles> | ReturnType<typeof useInfiniteLibrary>
  /** Shown when the request succeeds with no articles */
  empty: string
  /** Grid width: `wide` fills the page (3 columns), `narrow` a reading column (2) */
  width?: 'wide' | 'narrow'
}

const SKELETON_CARDS = 6

/** A grid of session cards with its loading, empty and error states and a "show more" button. */
export function StoryList({ query, empty, width = 'wide' }: StoryListProps) {
  const { t } = useLocale()
  const online = useOnlineStatus()
  const articles: Article[] = query.data?.pages.flatMap((page) => page.items) ?? []

  // Offline, requests wait (paused) instead of failing: say so rather than show skeletons forever
  if ((!online || query.fetchStatus === 'paused') && articles.length === 0) {
    return <OfflineNotice message={t('offline.feed')} />
  }

  if (query.isPending) {
    return (
      <div role="status" aria-label={t('feed.loading')} className={gridClass(width)}>
        {Array.from({ length: width === 'wide' ? SKELETON_CARDS : 4 }, (_, i) => (
          <ArticleCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (query.isError && articles.length === 0) {
    return (
      <div role="alert" className="py-16">
        <p className="text-ink-soft">{t('feed.error')}</p>
        <button
          type="button"
          onClick={() => query.refetch()}
          className="mt-5 cursor-pointer rounded-full border border-ink px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-cream"
        >
          {t('retry')}
        </button>
      </div>
    )
  }

  if (articles.length === 0) {
    return <p className="py-16 text-ink-soft">{empty}</p>
  }

  return (
    <>
      <ul aria-busy={query.isFetching} className={gridClass(width)}>
        {articles.map((article) => (
          <li key={article.id}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>

      {query.hasNextPage && (
        <div className="flex justify-center pt-10">
          <button
            type="button"
            onClick={() => query.fetchNextPage()}
            disabled={query.isFetchingNextPage}
            className="cursor-pointer rounded-full border border-ink bg-paper px-6 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-cream disabled:cursor-wait disabled:border-rule-strong disabled:text-ink-soft disabled:hover:bg-paper"
          >
            {query.isFetchingNextPage ? t('feed.loading') : t('feed.loadMore')}
          </button>
        </div>
      )}

      {query.isFetchNextPageError && (
        <p role="alert" className="mt-4 text-center text-sm text-ink-soft">
          {t('feed.error')}
        </p>
      )}
    </>
  )
}
