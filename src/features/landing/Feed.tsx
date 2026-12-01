import { Link, useLocation } from 'react-router-dom'
import { LangFilter } from '@/features/feed/LangFilter'
import { StoryList } from '@/features/feed/StoryList'
import { StoryRowSkeleton } from '@/features/feed/StoryRow'
import type { FeedFilters, FeedTab } from '@/features/feed/useFeedFilters'
import { useLocale } from '@/features/locale/LocaleContext'
import type { useInfiniteArticles, useInfiniteForYou } from '@/hooks/api/useWebApi'
import { ArticleSource } from '@/types/enums'
import type { ArticleCategory } from '@/types/models'

/** Why the For you tab cannot list articles yet, if it cannot */
export type ForYouState = 'guest' | 'no-interests' | 'ready'

interface FeedProps {
  /** The tab on screen; `null` while the reader's profile is still loading */
  active: FeedTab | null
  /** The tab shown when the URL names none */
  defaultTab: FeedTab
  category: string | null
  lang: FeedFilters['lang']
  topics: ArticleCategory[]
  allQuery: ReturnType<typeof useInfiniteArticles>
  forYouQuery: ReturnType<typeof useInfiniteForYou>
  forYouState: ForYouState
  onFilter: (patch: Partial<FeedFilters>) => void
}

/** The single reading column: For you · All · categories, the language control, then the stories. */
export function Feed({ active, defaultTab, category, lang, topics, allQuery, forYouQuery, forYouState, onFilter }: FeedProps) {
  const { t } = useLocale()

  // The URL only spells out a tab when it differs from the default
  const pick = (tab: FeedTab) => onFilter({ feed: tab === defaultTab ? null : tab, category: null })
  const tabs: { key: string; label: string; selected: boolean; onSelect: () => void }[] = [
    { key: 'for-you', label: t('feed.forYou'), selected: active === 'for-you', onSelect: () => pick('for-you') },
    { key: 'all', label: t('feed.all'), selected: active === 'all' && category === null, onSelect: () => pick('all') },
    ...topics.map((c) => ({ key: c.slug, label: c.name, selected: category === c.slug, onSelect: () => onFilter({ category: c.slug, feed: null }) })),
  ]

  const showsImported = active === 'all' && category !== null && (allQuery.data?.pages.some((page) => page.items.some((a) => a.source.id === ArticleSource.RSS)) ?? false)

  return (
    <section id="feed" aria-label={t('feed.label')} className="min-w-0 scroll-mt-24">
      <div className="sticky top-[4.5rem] z-10 flex items-end gap-4 border-b border-rule-strong bg-paper pt-6">
        <div role="group" aria-label={t('feed.label')} className="flex min-w-0 flex-1 gap-7 overflow-x-auto text-sm [scrollbar-width:none]">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-pressed={tab.selected}
              onClick={tab.onSelect}
              className={`-mb-px shrink-0 cursor-pointer border-b pb-4 transition-colors ${
                tab.selected ? 'border-ink text-ink' : 'border-transparent text-ink-soft hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mb-2.5">
          <LangFilter value={lang} onChange={(next) => onFilter({ lang: next })} />
        </div>
      </div>

      {showsImported && <p className="mt-6 text-sm leading-relaxed text-ink-soft">{t('wire.note')}</p>}

      {active === null ? (
        <div role="status" aria-label={t('feed.loading')}>
          <StoryRowSkeleton />
        </div>
      ) : active === 'all' ? (
        <StoryList query={allQuery} empty={t('feed.empty')} />
      ) : forYouState === 'ready' ? (
        <StoryList query={forYouQuery} empty={t('forYou.empty')} />
      ) : (
        <ForYouInvitation state={forYouState} />
      )}
    </section>
  )
}

/** What For you shows instead of stories: an invitation to sign up, or to pick sections. */
function ForYouInvitation({ state }: { state: Exclude<ForYouState, 'ready'> }) {
  const { t } = useLocale()
  const location = useLocation()
  const guest = state === 'guest'

  return (
    <div className="py-14">
      <h2 className="text-balance font-serif text-[1.75rem] font-bold leading-snug">{guest ? t('forYou.guestTitle') : t('forYou.noInterestsTitle')}</h2>
      <p className="mt-3 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-soft">{guest ? t('forYou.guestBody') : t('forYou.noInterestsBody')}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        {guest ? (
          <>
            <Link to="/register" className="inline-flex rounded-full bg-button px-6 py-2.5 text-white transition-colors duration-200 hover:bg-black">
              {t('account.cta')}
            </Link>
            <Link to="/login" state={{ from: location }} className="text-[0.9375rem] font-medium underline">
              {t('signIn')}
            </Link>
          </>
        ) : (
          <Link to="/welcome/interests" className="inline-flex rounded-full bg-button px-6 py-2.5 text-white transition-colors duration-200 hover:bg-black">
            {t('forYou.pick')}
          </Link>
        )}
      </div>
    </div>
  )
}
