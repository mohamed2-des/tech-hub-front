import { useLocale } from '@/features/locale/LocaleContext'
import { OfflineNotice } from '@/features/offline/OfflineBand'
import { useOnlineStatus } from '@/features/offline/useOnlineStatus'
import type { ReactNode } from 'react'
import type { useInfiniteArticles } from '@/hooks/api/useWebApi'
import type { Article } from '@/types/models'
import { StoryRow, StoryRowSkeleton } from './StoryRow'

interface StoryListProps {
  query: ReturnType<typeof useInfiniteArticles>
  /** Shown when the request succeeds with no articles */
  empty: string
  /** Optional control at the end of each row */
  rowAction?: (article: Article) => ReactNode
}

const SKELETON_ROWS = 4

/** The hairline-divided story list with its loading, empty and error states and a "show more" button. */
export function StoryList({ query, empty, rowAction }: StoryListProps) {
  const { t } = useLocale()
  const online = useOnlineStatus()
  const articles = query.data?.pages.flatMap((page) => page.items) ?? []

  // Offline, requests wait (paused) instead of failing: say so rather than show skeletons forever
  if ((!online || query.fetchStatus === 'paused') && articles.length === 0) {
    return <OfflineNotice message={t('offline.feed')} />
  }

  if (query.isPending) {
    return (
      <div role="status" aria-label={t('feed.loading')}>
        {Array.from({ length: SKELETON_ROWS }, (_, i) => (
          <div key={i} className="border-b border-rule last:border-b-0">
            <StoryRowSkeleton />
          </div>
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
          className="mt-5 cursor-pointer rounded-full border border-ink px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-white"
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
      <ul aria-busy={query.isFetching}>
        {articles.map((article) => (
          <li key={article.id} className="border-b border-rule last:border-b-0">
            <StoryRow article={article} action={rowAction?.(article)} />
          </li>
        ))}
      </ul>

      {query.hasNextPage && (
        <div className="flex justify-center border-t border-rule pt-10">
          <button
            type="button"
            onClick={() => query.fetchNextPage()}
            disabled={query.isFetchingNextPage}
            className="cursor-pointer rounded-full border border-ink px-6 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-white disabled:cursor-wait disabled:border-rule-strong disabled:text-ink-soft disabled:hover:bg-transparent"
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
