import { StoryList } from '@/features/feed/StoryList'
import { StoryRow, StoryRowSkeleton } from '@/features/feed/StoryRow'
import { BookmarkIcon } from '@/features/article/icons'
import { useLocale } from '@/features/locale/LocaleContext'
import { useOnlineStatus } from '@/features/offline/useOnlineStatus'
import { useSavedArticles } from '@/features/offline/useSavedArticles'
import { useInfiniteLibrary, useRemoveFromLibrary } from '@/hooks/api/useEngagementApi'

/** 🔒 My Library: the articles the reader saved, newest saved first. Offline, the copies on this device. */
export default function LibraryPage() {
  const { t } = useLocale()
  const online = useOnlineStatus()

  return (
    <div className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-12 sm:pt-16">
      <title>{`${t('library.title')} · Tech Hub`}</title>
      <h1 className="font-serif text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.25]">{t('library.title')}</h1>
      <p className="mt-3 text-[1.0625rem] text-ink-soft">{online ? t('library.lead') : t('offline.libraryNote')}</p>
      <div className="mt-8 border-t border-rule-strong">{online ? <OnlineLibrary /> : <OfflineLibrary />}</div>
    </div>
  )
}

function OnlineLibrary() {
  const { t } = useLocale()
  const library = useInfiniteLibrary()
  const remove = useRemoveFromLibrary()

  return (
    <StoryList
      query={library}
      empty={t('library.empty')}
      rowAction={(article) => (
        <button
          type="button"
          onClick={() => remove.mutate(article.slug)}
          disabled={remove.isPending && remove.variables === article.slug}
          aria-label={t('library.remove')}
          title={t('library.remove')}
          className="-m-2 shrink-0 cursor-pointer p-2 text-ink transition-colors hover:text-ink-soft disabled:cursor-wait disabled:opacity-50"
        >
          <BookmarkIcon filled className="h-5 w-5" />
        </button>
      )}
    />
  )
}

/** The saved copies read from the device; removing needs the network, so rows carry no action. */
function OfflineLibrary() {
  const { t } = useLocale()
  const saved = useSavedArticles()

  if (saved.isPending) {
    return (
      <div role="status" aria-label={t('feed.loading')}>
        <StoryRowSkeleton />
      </div>
    )
  }

  const items = saved.data ?? []
  if (items.length === 0) return <p className="py-16 text-ink-soft">{t('offline.libraryEmpty')}</p>

  return (
    <ul>
      {items.map(({ article }) => (
        <li key={article.id} className="border-b border-rule last:border-b-0">
          <StoryRow article={article} />
        </li>
      ))}
    </ul>
  )
}
