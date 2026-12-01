import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '@/api/errors'
import { ArticleActions } from '@/features/article/ArticleActions'
import { CommentsSection } from '@/features/comments/CommentsSection'
import { textLangProps } from '@/features/landing/format'
import { ArrowIcon, Avatar, StoryMeta, useAuthorName } from '@/features/landing/parts'
import { useLocale } from '@/features/locale/LocaleContext'
import { OfflineNotice } from '@/features/offline/OfflineBand'
import { useOnlineStatus } from '@/features/offline/useOnlineStatus'
import { useSavedArticle } from '@/features/offline/useSavedArticles'
import { useArticle } from '@/hooks/api/useWebApi'
import { ArticleSource } from '@/types/enums'
import type { ArticleDetails } from '@/types/models'
import NotFoundPage from './NotFoundPage'

const ArticleBody = lazy(() => import('@/features/article/ArticleBody'))

export default function ArticlePage() {
  const { slug } = useParams()
  const { t } = useLocale()
  const online = useOnlineStatus()
  const article = useArticle(slug)
  // No answer from the API: offline (requests wait, "paused"), or the request failed on the network
  const unreachable =
    !online || article.fetchStatus === 'paused' || (article.isError && article.error instanceof ApiError && article.error.isNetwork)
  const saved = useSavedArticle(slug, unreachable && !article.data)

  // Already loaded this visit: keep showing it, without the parts that need the network
  if (article.data) return <ArticleView article={article.data} offline={!online} />

  if (unreachable) {
    if (saved.isPending) return <ArticleSkeleton />
    if (saved.data) return <ArticleView article={saved.data.article} offline savedCopy />
    return (
      <div className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-8">
        <OfflineNotice message={t('offline.articleMissing')} />
      </div>
    )
  }

  if (article.isPending) return <ArticleSkeleton />

  if (article.isError) {
    if (article.error instanceof ApiError && article.error.isNotFound) return <NotFoundPage />
    return (
      <div role="alert" className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-16">
        <p className="text-ink-soft">{t('article.error')}</p>
        <button
          type="button"
          onClick={() => article.refetch()}
          className="mt-5 cursor-pointer rounded-full border border-ink px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-white"
        >
          {t('retry')}
        </button>
      </div>
    )
  }

  return null
}

interface ArticleViewProps {
  article: ArticleDetails
  /** No connection: hide likes, saving, sharing and comments (they all need the API) */
  offline?: boolean
  /** Rendered from the copy stored on this device */
  savedCopy?: boolean
}

function ArticleView({ article, offline = false, savedCopy = false }: ArticleViewProps) {
  const { t } = useLocale()
  const author = useAuthorName(article)
  const imported = article.source.id === ArticleSource.RSS

  return (
    <article className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-12 sm:pt-16">
      <title>{`${article.title} · Tech Hub`}</title>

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

      {savedCopy && <p className="mt-6 text-[0.8125rem] text-ink-soft">{t('offline.savedCopy')}</p>}

      {!offline && (
        <div className="mt-8">
          <ArticleActions article={article} />
        </div>
      )}

      <div {...textLangProps(article)} className="prose-read mt-10">
        {article.body ? (
          <Suspense fallback={<p className="text-ink-soft">{article.excerpt}</p>}>
            <ArticleBody markdown={article.body} />
          </Suspense>
        ) : (
          <p>{article.excerpt}</p>
        )}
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

      {!offline && (
        <>
          {/* The same actions again once the reader reaches the end */}
          <div className="mt-12">
            <ArticleActions article={article} />
          </div>

          <CommentsSection slug={article.slug} count={article.comments_count} />
        </>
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

/** Title, byline and paragraph placeholders in the article's own rhythm. */
function ArticleSkeleton() {
  const { t } = useLocale()
  return (
    <div role="status" aria-label={t('feed.loading')} className="mx-auto max-w-[42.5rem] px-5 pb-24 pt-12 motion-safe:animate-pulse sm:pt-16">
      <div className="h-9 w-11/12 rounded-full bg-rule" />
      <div className="mt-3 h-9 w-2/3 rounded-full bg-rule" />
      <div className="mt-8 flex items-center gap-3">
        <span className="h-11 w-11 rounded-full bg-rule" />
        <div className="h-4 w-40 rounded-full bg-rule" />
      </div>
      <div className="mt-8 border-t border-rule-strong" />
      {[100, 96, 92, 60].map((w) => (
        <div key={w} className="mt-6 h-5 rounded-full bg-rule" style={{ width: `${w}%` }} />
      ))}
    </div>
  )
}
