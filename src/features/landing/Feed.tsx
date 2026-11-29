import { Link } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'
import { ArticleSource } from '@/types/enums'
import type { ArticleCategory, ArticleDetails } from '@/types/models'
import { textLangProps } from './format'
import { AuthorLine, StoryMeta } from './parts'

/** `null` = every category */
export type FeedFilter = string | null

interface FeedProps {
  items: ArticleDetails[]
  topics: ArticleCategory[]
  filter: FeedFilter
  onFilter: (filter: FeedFilter) => void
}

/** The single reading column: category tabs over a hairline-divided list of stories. */
export function Feed({ items, topics, filter, onFilter }: FeedProps) {
  const { t } = useLocale()
  const visible = filter ? items.filter((a) => a.category?.slug === filter) : items
  const tabs: { slug: FeedFilter; label: string }[] = [{ slug: null, label: t('feed.all') }, ...topics.map((c) => ({ slug: c.slug, label: c.name }))]
  const showsImported = visible.some((a) => a.source.id === ArticleSource.RSS)

  return (
    <section id="feed" aria-label={t('feed.label')} className="min-w-0 scroll-mt-24">
      <div className="sticky top-[4.5rem] z-10 bg-paper pt-6">
        <div role="group" aria-label={t('feed.label')} className="flex gap-7 overflow-x-auto border-b border-rule-strong text-sm [scrollbar-width:none]">
          {tabs.map((tab) => {
            const active = tab.slug === filter
            return (
              <button
                key={tab.slug ?? 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => onFilter(tab.slug)}
                className={`-mb-px shrink-0 cursor-pointer border-b pb-4 transition-colors ${
                  active ? 'border-ink text-ink' : 'border-transparent text-ink-soft hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {filter !== null && showsImported && <p className="mt-6 text-sm leading-relaxed text-ink-soft">{t('wire.note')}</p>}

      {visible.length === 0 ? (
        <p className="py-16 text-ink-soft">{t('feed.empty')}</p>
      ) : (
        <ul>
          {visible.map((article) => (
            <li key={article.id} className="border-b border-rule last:border-b-0">
              <FeedStory article={article} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function FeedStory({ article }: { article: ArticleDetails }) {
  const href = `/articles/${article.slug}`
  return (
    <article className="py-8">
      <AuthorLine article={article} />
      <div className="mt-3 flex items-start gap-6 sm:gap-12">
        <Link to={href} className="group min-w-0 flex-1">
          <h2 {...textLangProps(article)} className="text-pretty text-[1.25rem] font-bold leading-[1.45] text-ink sm:text-[1.5rem] rtl:text-right ltr:text-left">
            {article.title}
          </h2>
          <p {...textLangProps(article)} className="mt-2 line-clamp-2 font-serif text-[1rem] leading-[1.75] text-ink-soft rtl:text-right ltr:text-left">
            {article.excerpt}
          </p>
        </Link>
        {article.cover && (
          <Link to={href} tabIndex={-1} aria-hidden="true" className="shrink-0">
            <img src={article.cover} alt="" loading="lazy" className="h-[3.5rem] w-20 object-cover sm:h-[6.75rem] sm:w-40" />
          </Link>
        )}
      </div>
      <div className="mt-4">
        <StoryMeta article={article} />
      </div>
    </article>
  )
}
