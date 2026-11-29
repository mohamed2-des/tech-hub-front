import { Link } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'
import type { ArticleCategory, ArticleDetails } from '@/types/models'
import { USING_DEMO_CONTENT } from './demoArticles'
import type { FeedFilter } from './Feed'
import { textLangProps } from './format'
import { NewsletterBox } from './NewsletterBox'
import { AuthorLine, StoryMeta } from './parts'

interface SidebarProps {
  picks: ArticleDetails[]
  topics: ArticleCategory[]
  filter: FeedFilter
  onFilter: (filter: FeedFilter) => void
}

/** The quiet end column: team picks, topic pills, the newsletter. */
export function Sidebar({ picks, topics, filter, onFilter }: SidebarProps) {
  const { t } = useLocale()

  function pickTopic(slug: string) {
    onFilter(filter === slug ? null : slug)
    document.getElementById('feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside className="flex flex-col gap-10 pt-10 lg:border-s lg:border-rule-strong lg:ps-10">
      {USING_DEMO_CONTENT && (
        <p className="rounded-md bg-wash px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-soft">
          <span className="font-medium text-ink">{t('demoBadge')}.</span> {t('demoNote')}
        </p>
      )}

      {picks.length > 0 && (
        <section aria-labelledby="picks-title">
          <h2 id="picks-title" className="text-base font-medium">
            {t('picks.title')}
          </h2>
          <ul className="mt-5 flex flex-col gap-6">
            {picks.map((article) => (
              <li key={article.id}>
                <AuthorLine article={article} />
                <Link to={`/articles/${article.slug}`} className="mt-2 block hover:underline">
                  <h3 {...textLangProps(article)} className="text-[1rem] font-bold leading-[1.5] rtl:text-right ltr:text-left">
                    {article.title}
                  </h3>
                </Link>
                <div className="mt-2">
                  <StoryMeta article={article} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {topics.length > 0 && (
        <section aria-labelledby="topics-title">
          <h2 id="topics-title" className="text-base font-medium">
            {t('topics.title')}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <button
                  type="button"
                  aria-pressed={filter === topic.slug}
                  onClick={() => pickTopic(topic.slug)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                    filter === topic.slug ? 'bg-button text-white' : 'bg-pill text-ink hover:bg-rule-strong'
                  }`}
                >
                  {topic.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <NewsletterBox />
    </aside>
  )
}
