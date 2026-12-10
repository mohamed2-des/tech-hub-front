import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '@/api/errors'
import { ArticleActions } from '@/features/article/ArticleActions'
import { CommentsSection } from '@/features/comments/CommentsSection'
import { textLangProps } from '@/features/landing/format'
import { ArrowIcon, StoryMeta, useAuthorName } from '@/features/landing/parts'
import { SectionHeading } from '@/features/landing/sections'
import { ArticleCard, Cover, TrackChip } from '@/features/feed/ArticleCard'
import { gridClass } from '@/features/feed/grid'
import { useLocale } from '@/features/locale/LocaleContext'
import { OfflineNotice } from '@/features/offline/OfflineBand'
import { useOnlineStatus } from '@/features/offline/useOnlineStatus'
import { useSavedArticle } from '@/features/offline/useSavedArticles'
import { useArticle, useArticles } from '@/hooks/api/useWebApi'
import { ArticleSource } from '@/types/enums'
import type { ArticleCategory, ArticleDetails } from '@/types/models'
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
          className="mt-5 cursor-pointer rounded-full border border-ink px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-paper"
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
    <article>
      <title>{`${article.title} · Tech Hub`}</title>

      <header className="mx-auto max-w-[52rem] px-5 pt-10 text-center sm:px-10 sm:pt-14">
        <h1 {...textLangProps(article)} className="text-balance text-[clamp(1.9rem,4.4vw,3rem)] font-bold leading-[1.35] tracking-[-0.01em]">
          {article.title}
        </h1>
        {article.body && (
          <p {...textLangProps(article)} className="mx-auto mt-5 max-w-[42rem] text-pretty font-serif text-[clamp(1.0625rem,2vw,1.25rem)] leading-[1.85] text-ink-soft">
            {article.excerpt}
          </p>
        )}
        <div aria-hidden="true" className="mx-auto mt-7 h-0.5 w-14 bg-accent" />
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <TrackChip article={article} />
          {author && <bdi className="text-[0.9375rem] font-medium text-olive">{author}</bdi>}
          <StoryMeta article={article} />
        </div>
      </header>

      {article.cover && (
        <div className="mx-auto mt-9 max-w-[64rem] px-5 sm:px-10">
          <div className="rounded-[14px] border border-rule-strong bg-paper p-2">
            <Cover article={article} eager className="lead-wipe aspect-[16/9] rounded-[8px]" />
          </div>
        </div>
      )}

      {/* The reading sheet */}
      <div className="mx-auto max-w-[52rem] px-5 pt-8 sm:px-10 sm:pt-10">
        <div className="rounded-[14px] border border-rule-strong bg-paper px-5 py-8 sm:px-12 sm:py-12">
          {savedCopy && <p className="mb-6 text-[0.8125rem] text-ink-soft">{t('offline.savedCopy')}</p>}

          {!offline && <ArticleActions article={article} />}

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
            <div className="mt-12 flex flex-col gap-4 rounded-[10px] bg-wash px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-ink-soft">
                {t('sourceLabel')}: <bdi className="font-medium text-ink">{article.source_name}</bdi>
              </p>
              {article.source_url && (
                <a
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-accent-deep"
                >
                  {t('readAtSource')}
                  <ArrowIcon />
                </a>
              )}
            </div>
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
        </div>
      </div>

      {!offline && article.category && <MoreInTrack article={article} category={article.category} />}

      <div className="mx-auto max-w-[80rem] px-5 pb-24 pt-14 sm:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-5 py-2.5 text-sm transition-colors duration-200 hover:bg-button hover:text-paper"
        >
          <ArrowIcon className="rotate-180" />
          {t('backHome')}
        </Link>
      </div>
    </article>
  )
}

const MORE_COUNT = 3

/** Three more articles from the same section, under the article. */
function MoreInTrack({ article, category }: { article: ArticleDetails; category: ArticleCategory }) {
  const { t } = useLocale()
  const query = useArticles({ category: category.slug, per_page: MORE_COUNT + 1 })
  const more = (query.data?.items ?? []).filter((a) => a.id !== article.id).slice(0, MORE_COUNT)
  if (more.length === 0) return null

  return (
    <section aria-labelledby="more-in-track" className="mx-auto max-w-[80rem] px-5 pt-16 sm:px-10">
      <SectionHeading id="more-in-track" title={`${t('article.moreIn')} ${category.name}`} more={`/?category=${encodeURIComponent(category.slug)}`} />
      <ul className={gridClass()}>
        {more.map((item) => (
          <li key={item.id}>
            <ArticleCard article={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Title, byline and paragraph placeholders in the article's own rhythm. */
function ArticleSkeleton() {
  const { t } = useLocale()
  return (
    <div role="status" aria-label={t('feed.loading')} className="motion-safe:animate-pulse">
      <div className="mx-auto flex max-w-[52rem] flex-col items-center px-5 pt-10 sm:px-10 sm:pt-14">
        <div className="h-9 w-11/12 rounded-full bg-rule" />
        <div className="mt-3 h-9 w-2/3 rounded-full bg-rule" />
        <div className="mt-8 h-4 w-48 rounded-full bg-rule" />
      </div>
      <div className="mx-auto max-w-[52rem] px-5 pb-24 pt-10 sm:px-10">
        {[100, 96, 92, 60].map((w) => (
          <div key={w} className="mt-6 h-5 rounded-full bg-rule" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  )
}
