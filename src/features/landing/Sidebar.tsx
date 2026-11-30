import { Link } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'
import type { Article, ArticleCategory } from '@/types/models'
import { textLangProps } from './format'
import { NewsletterBox } from './NewsletterBox'
import { AuthorLine, StoryMeta } from './parts'

interface SidebarProps {
  picks: Article[]
  topics: ArticleCategory[]
  category: string | null
  onCategory: (slug: string | null) => void
}

/** The quiet end column: team picks, topic pills, the newsletter. */
export function Sidebar({ picks, topics, category, onCategory }: SidebarProps) {
  const { t } = useLocale()

  function pickTopic(slug: string) {
    onCategory(category === slug ? null : slug)
    document.getElementById('feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside className="flex flex-col gap-10 pt-10 lg:border-s lg:border-rule-strong lg:ps-10">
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
                  aria-pressed={category === topic.slug}
                  onClick={() => pickTopic(topic.slug)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                    category === topic.slug ? 'bg-button text-white' : 'bg-pill text-ink hover:bg-rule-strong'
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
