import { ArticleCard, ArticleCardSkeleton } from '@/features/feed/ArticleCard'
import { gridClass } from '@/features/feed/grid'
import { StoryList } from '@/features/feed/StoryList'
import { useLocale } from '@/features/locale/LocaleContext'
import { useOnlineStatus } from '@/features/offline/useOnlineStatus'
import { useSavedArticles } from '@/features/offline/useSavedArticles'
import { useInfiniteLibrary } from '@/hooks/api/useEngagementApi'

/**
 * 🔒 My Library: the articles the reader saved, newest saved first. Unsaving from a card's own
 * save button removes it here too. Offline, the copies on this device.
 */
export default function LibraryPage() {
  const { t } = useLocale()
  const online = useOnlineStatus()

  return (
    <div className="mx-auto max-w-[80rem] px-5 pb-24 pt-10 sm:px-10 sm:pt-14">
      <title>{`${t('library.title')} · Tech Hub`}</title>
      <h1 className="text-center text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.25]">{t('library.title')}</h1>
      <p className="mt-3 text-center text-[1.0625rem] text-ink-soft">{online ? t('library.lead') : t('offline.libraryNote')}</p>
      <div className="mt-8 border-t border-rule-strong pt-8">{online ? <OnlineLibrary /> : <OfflineLibrary />}</div>
    </div>
  )
}

function OnlineLibrary() {
  const { t } = useLocale()
  const library = useInfiniteLibrary()
  return <StoryList query={library} empty={t('library.empty')} />
}

/** The saved copies read from the device; every control needs the network, so cards carry none. */
function OfflineLibrary() {
  const { t } = useLocale()
  const saved = useSavedArticles()

  if (saved.isPending) {
    return (
      <div role="status" aria-label={t('feed.loading')} className={gridClass()}>
        {[0, 1, 2].map((i) => (
          <ArticleCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  const items = saved.data ?? []
  if (items.length === 0) return <p className="py-16 text-ink-soft">{t('offline.libraryEmpty')}</p>

  return (
    <ul className={gridClass()}>
      {items.map(({ article }) => (
        <li key={article.id}>
          <ArticleCard article={article} actions={false} />
        </li>
      ))}
    </ul>
  )
}
