import { Link, useParams } from 'react-router-dom'
import { useDemoArticle } from '@/features/landing/useEdition'
import { textLangProps } from '@/features/landing/format'
import { ArrowIcon, Avatar, StoryMeta, useAuthorName } from '@/features/landing/parts'
import { useLocale } from '@/features/locale/LocaleContext'
import { ArticleSource } from '@/types/enums'
import type { ArticleDetails } from '@/types/models'
import NotFoundPage from './NotFoundPage'

export default function ArticlePage() {
  const { slug } = useParams()
  const article = useDemoArticle(slug)
  if (!article) return <NotFoundPage />
  return <ArticleView article={article} />
}

function ArticleView({ article }: { article: ArticleDetails }) {
  const { t } = useLocale()
  const author = useAuthorName(article)
  const paragraphs = (article.body ?? article.excerpt).split(/\n{2,}/)
  const imported = article.source.id === ArticleSource.RSS

  return (
    <article className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-12 sm:pt-16">
      <h1 {...textLangProps(article)} className="text-balance text-[clamp(1.85rem,4.5vw,2.625rem)] font-bold leading-[1.35] tracking-[-0.01em]">
        {article.title}
      </h1>
      {article.body && (
        <p {...textLangProps(article)} className="mt-4 font-serif text-[1.25rem] leading-[1.8] text-ink-soft">
          {article.excerpt}
        </p>
      )}

      <div className="mt-8 flex items-center gap-3">
        <Avatar article={article} size="lg" />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2 text-[0.95rem]">
            <bdi className="font-medium">{author}</bdi>
            {article.category && (
              <>
                <span aria-hidden="true" className="text-ink-soft">
                  ·
                </span>
                <span className="text-ink-soft">{article.category.name}</span>
              </>
            )}
          </p>
          <div className="mt-0.5">
            <StoryMeta article={article} />
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-rule-strong" />

      <div {...textLangProps(article)} className="prose-read mt-10 space-y-8">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {imported && (
        <p className="mt-12 rounded-md bg-wash px-5 py-4 text-sm leading-relaxed text-ink-soft">
          {t('sourceLabel')}: <bdi className="font-medium text-ink">{article.source_name}</bdi>
          {article.source_url && (
            <>
              {' · '}
              <a href={article.source_url} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                {t('readAtSource')}
              </a>
            </>
          )}
        </p>
      )}

      <Link
        to="/"
        className="mt-14 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-white"
      >
        <ArrowIcon className="rotate-180" />
        {t('backHome')}
      </Link>
    </article>
  )
}
