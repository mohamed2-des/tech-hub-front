import { LangFilter } from '@/features/feed/LangFilter'
import { StoryList } from '@/features/feed/StoryList'
import type { FeedFilters } from '@/features/feed/useFeedFilters'
import { useLocale } from '@/features/locale/LocaleContext'
import type { useInfiniteArticles } from '@/hooks/api/useWebApi'
import { ArticleSource } from '@/types/enums'
import type { ArticleCategory } from '@/types/models'

interface FeedProps {
  query: ReturnType<typeof useInfiniteArticles>
  topics: ArticleCategory[]
  filters: Pick<FeedFilters, 'category' | 'lang'>
  onFilter: (patch: Partial<FeedFilters>) => void
}

/** The single reading column: category tabs and the language control over the story list. */
export function Feed({ query, topics, filters, onFilter }: FeedProps) {
  const { t } = useLocale()
  const tabs: { slug: string | null; label: string }[] = [{ slug: null, label: t('feed.all') }, ...topics.map((c) => ({ slug: c.slug, label: c.name }))]
  const showsImported = query.data?.pages.some((page) => page.items.some((a) => a.source.id === ArticleSource.RSS)) ?? false

  return (
    <section id="feed" aria-label={t('feed.label')} className="min-w-0 scroll-mt-24">
      <div className="sticky top-[4.5rem] z-10 flex items-end gap-4 border-b border-rule-strong bg-paper pt-6">
        <div role="group" aria-label={t('feed.label')} className="flex min-w-0 flex-1 gap-7 overflow-x-auto text-sm [scrollbar-width:none]">
          {tabs.map((tab) => {
            const active = tab.slug === filters.category
            return (
              <button
                key={tab.slug ?? 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => onFilter({ category: tab.slug })}
                className={`-mb-px shrink-0 cursor-pointer border-b pb-4 transition-colors ${
                  active ? 'border-ink text-ink' : 'border-transparent text-ink-soft hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
        <div className="mb-2.5">
          <LangFilter value={filters.lang} onChange={(lang) => onFilter({ lang })} />
        </div>
      </div>

      {filters.category !== null && showsImported && <p className="mt-6 text-sm leading-relaxed text-ink-soft">{t('wire.note')}</p>}

      <StoryList query={query} empty={t('feed.empty')} />
    </section>
  )
}
