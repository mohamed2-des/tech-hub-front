import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CardActions } from '@/features/article/CardActions'
import { ArticleCard, ArticleCardSkeleton, CoverBackdrop, PictureCard, StoryLine, TrackChip } from '@/features/feed/ArticleCard'
import { gridClass } from '@/features/feed/grid'
import { useLocale } from '@/features/locale/LocaleContext'
import { useArticles, useInfiniteForYou } from '@/hooks/api/useWebApi'
import type { Article, ArticleCategory } from '@/types/models'
import { formatWhen, textLangProps } from './format'
import { ArrowIcon } from './parts'

const number = (n: number, locale: string) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(n)
const trackLink = (track: ArticleCategory) => `/?category=${encodeURIComponent(track.slug)}`

/** A section title with an optional "see all" link (`more` is its address) at the end. */
export function SectionHeading({ id, title, more }: { id: string; title: string; more?: string }) {
  const { t } = useLocale()
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-tight">
        {title}
      </h2>
      {more && (
        <Link
          to={more}
          aria-label={`${t('section.more')}: ${title}`}
          className="flex shrink-0 items-center gap-1.5 text-[0.875rem] font-medium text-accent transition-colors hover:text-accent-deep"
        >
          {t('section.more')}
          <ArrowIcon />
        </Link>
      )}
    </div>
  )
}

/** Four small stories above the lead, each from a different section. */
export function TopStrip({ articles }: { articles: Article[] }) {
  const { t } = useLocale()
  if (articles.length === 0) return null
  return (
    <section aria-label={t('strip.label')}>
      <ul className="flex snap-x gap-4 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible">
        {articles.map((article) => (
          <li key={article.id} className="w-[17rem] shrink-0 snap-start rounded-[14px] border border-rule-strong bg-paper p-2 lg:w-auto">
            <StoryLine article={article} showTrack />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The lead story over its own cover, with the newest headlines in the same dark block. */
export function LeadBlock({ lead, latest }: { lead: Article | undefined; latest: Article[] }) {
  if (!lead) {
    return <div aria-hidden="true" className="h-[34rem] rounded-[14px] bg-rule motion-safe:animate-pulse" />
  }
  return (
    <div className={`grid rounded-[14px] bg-board text-cream ${latest.length > 0 ? 'lg:grid-cols-[minmax(0,1fr)_22rem]' : ''}`}>
      <LeadStory article={lead} />
      {latest.length > 0 && <LatestPanel articles={latest} />}
    </div>
  )
}

function LeadStory({ article }: { article: Article }) {
  const { t } = useLocale()
  const to = `/articles/${article.slug}`
  return (
    <article className="group relative isolate flex min-h-[30rem] flex-col justify-end rounded-[14px] has-[[aria-expanded=true]]:z-20 sm:min-h-[34rem]">
      <CoverBackdrop article={article} eager className="lead-wipe rounded-t-[14px] lg:rounded-se-none lg:rounded-es-[14px]" />
      <TrackChip article={article} className="absolute start-5 top-5 sm:start-8 sm:top-8" />
      <div className="p-5 sm:p-8">
        <h1 {...textLangProps(article)} className="text-balance text-start text-[clamp(1.75rem,3.6vw,2.875rem)] font-bold leading-[1.35] tracking-[-0.01em]">
          <Link to={to} className="outline-none after:absolute after:inset-0 after:z-0 after:rounded-[14px] focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-cream">
            {article.title}
          </Link>
        </h1>
        {article.excerpt && (
          <p {...textLangProps(article)} className="mt-3 line-clamp-2 text-start font-serif text-[1.0625rem] leading-[1.8] text-cream/90 sm:text-[1.125rem]">
            {article.excerpt}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
          <Link to={to} className="relative z-10 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:bg-pill dark:bg-action dark:text-cream dark:hover:bg-action-deep">
            {t('lead.read')}
            <ArrowIcon />
          </Link>
          <div className="w-full sm:w-56">
            <CardActions article={article} tone="dark" />
          </div>
        </div>
      </div>
    </article>
  )
}

function LatestPanel({ articles }: { articles: Article[] }) {
  const { t, locale } = useLocale()
  return (
    <section aria-labelledby="newest-title" className="flex flex-col p-5 sm:p-7 [&_:focus-visible]:outline-cream">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="newest-title" className="text-[1.25rem] font-bold">
          {t('newest.title')}
        </h2>
        <Link to="/?feed=all" className="text-[0.8125rem] text-board-soft transition-colors hover:text-cream">
          {t('section.more')}
        </Link>
      </div>
      <ul className="mt-3 flex flex-1 flex-col justify-between">
        {articles.map((article) => (
          <li key={article.id} className="border-t border-cream/15 py-3.5 first:border-t-0">
            <Link to={`/articles/${article.slug}`} className="group block">
              <span className="block text-[0.8125rem] text-board-soft">
                {article.category && `${article.category.name} · `}
                {formatWhen(article.published_at, locale)}
              </span>
              <span {...textLangProps(article)} className="mt-1 line-clamp-2 text-start text-[0.9375rem] font-medium leading-[1.55] decoration-1 underline-offset-4 group-hover:underline">
                {article.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** «Don't miss»: one tall picture card and up to four small ones beside it. */
export function DontMiss({ articles }: { articles: Article[] }) {
  const { t } = useLocale()
  if (articles.length === 0) return null
  const [first, ...rest] = articles
  return (
    <section aria-labelledby="dont-miss-title" className="min-w-0">
      <SectionHeading id="dont-miss-title" title={t('dontMiss.title')} />
      <ul className="grid grid-cols-2 gap-4 lg:auto-rows-[15.5rem] lg:grid-cols-3">
        <li className="col-span-2 lg:col-span-1 lg:row-span-2">
          <PictureCard article={first} large className="h-full min-h-[22rem]" />
        </li>
        {rest.map((article) => (
          <li key={article.id}>
            <PictureCard article={article} className="h-full min-h-[14rem]" />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The five articles readers engage with most, ranked. Hidden until something has a like or a comment. */
export function MostEngaged() {
  const { t, locale } = useLocale()
  const items = (useArticles({ sort: 'popular', per_page: 5 }).data?.items ?? []).filter((a) => a.likes_count + a.comments_count > 0)
  if (items.length === 0) return null
  return (
    <section aria-labelledby="engaged-title" className="flex flex-col rounded-[14px] border border-rule-strong bg-paper p-5 sm:p-6">
      <h2 id="engaged-title" className="text-[1.25rem] font-bold">
        {t('board.engaged')}
      </h2>
      <ol className="mt-2 flex flex-1 flex-col justify-between">
        {items.map((article, i) => (
          <li key={article.id} className="border-t border-rule py-3 first:border-t-0">
            <StoryLine article={article} rank={number(i + 1, locale)} />
          </li>
        ))}
      </ol>
    </section>
  )
}

export type ForYouState = 'guest' | 'no-interests' | 'ready'

/** For you: three articles from the reader's sections, or an invitation to sign up or pick some. */
export function ForYouSection({ state }: { state: ForYouState }) {
  const { t } = useLocale()
  const query = useInfiniteForYou({}, state === 'ready')
  const items = (query.data?.pages[0]?.items ?? []).slice(0, 3)

  if (state !== 'ready') return <ForYouInvitation state={state} />
  // Failed or offline: the full list further down says so, with a retry
  if (query.isError || query.fetchStatus === 'paused') return null

  return (
    <section aria-labelledby="for-you-title">
      <SectionHeading id="for-you-title" title={t('forYou.title')} more={items.length > 0 ? '/?feed=for-you' : undefined} />
      {query.isPending ? (
        <CardSkeletons />
      ) : items.length === 0 ? (
        <p className="text-ink-soft">{t('forYou.empty')}</p>
      ) : (
        <ul className={gridClass()}>
          {items.map((article) => (
            <li key={article.id}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** What For you shows instead of articles: an invitation to sign up, or to pick sections. */
export function ForYouInvitation({ state }: { state: Exclude<ForYouState, 'ready'> }) {
  const { t } = useLocale()
  const location = useLocation()
  const guest = state === 'guest'

  return (
    <section className="flex flex-col gap-6 rounded-[14px] border border-rule-strong bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <h2 className="text-balance text-[1.375rem] font-bold leading-snug">{guest ? t('forYou.guestTitle') : t('forYou.noInterestsTitle')}</h2>
        <p className="mt-2 max-w-[36rem] leading-relaxed text-ink-soft">{guest ? t('forYou.guestBody') : t('forYou.noInterestsBody')}</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          to={guest ? '/register' : '/welcome/interests'}
          className="inline-flex rounded-full bg-action px-6 py-3 font-medium text-cream transition-colors duration-200 hover:bg-action-deep"
        >
          {guest ? t('account.cta') : t('forYou.pick')}
        </Link>
        {guest && (
          <Link to="/login" state={{ from: location }} className="text-[0.9375rem] font-medium underline">
            {t('signIn')}
          </Link>
        )}
      </div>
    </section>
  )
}

function CardSkeletons() {
  return (
    <div aria-hidden="true" className={gridClass()}>
      {[0, 1, 2].map((i) => (
        <ArticleCardSkeleton key={i} />
      ))}
    </div>
  )
}

/**
 * The sections (categories), in a repeating rhythm of three: one spread across the page with a
 * large picture, then two side by side as columns.
 */
export function TrackSections({ tracks }: { tracks: ArticleCategory[] }) {
  const groups: ReactNode[] = []
  for (let i = 0; i < tracks.length; i += 3) {
    groups.push(<TrackSpread key={tracks[i].slug} track={tracks[i]} flip={i % 2 === 1} />)
    const pair = tracks.slice(i + 1, i + 3)
    if (pair.length > 0) {
      groups.push(
        <div key={`${tracks[i].slug}-pair`} className={`grid gap-x-8 gap-y-14 ${pair.length === 2 ? 'lg:grid-cols-2' : ''}`}>
          {pair.map((track) => (
            <TrackColumn key={track.slug} track={track} />
          ))}
        </div>,
      )
    }
  }
  return <>{groups}</>
}

/** One large picture card beside three lines; `flip` swaps their sides. */
function TrackSpread({ track, flip }: { track: ArticleCategory; flip: boolean }) {
  const query = useArticles({ category: track.slug, per_page: 4 })
  const items = query.data?.items ?? []
  if (items.length === 0) return query.isLoading ? <CardSkeletons /> : null
  const [first, ...rest] = items
  const id = `track-${track.slug}`
  const columns = flip ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'

  return (
    <section aria-labelledby={id}>
      <SectionHeading id={id} title={track.name} more={trackLink(track)} />
      <div className={`grid gap-x-8 gap-y-4 ${rest.length > 0 ? columns : ''}`}>
        <PictureCard article={first} large className={`min-h-[22rem] lg:min-h-[25rem] ${flip ? 'lg:order-2' : ''}`} />
        {rest.length > 0 && <Lines articles={rest} />}
      </div>
    </section>
  )
}

/** One clipping card over two lines. */
function TrackColumn({ track }: { track: ArticleCategory }) {
  const query = useArticles({ category: track.slug, per_page: 3 })
  const items = query.data?.items ?? []
  if (items.length === 0) return query.isLoading ? <ArticleCardSkeleton /> : null
  const [first, ...rest] = items
  const id = `track-${track.slug}`

  return (
    <section aria-labelledby={id} className="min-w-0">
      <SectionHeading id={id} title={track.name} more={trackLink(track)} />
      <div className="mb-2">
        <ArticleCard article={first} />
      </div>
      {rest.length > 0 && <Lines articles={rest} />}
    </section>
  )
}

function Lines({ articles }: { articles: Article[] }) {
  return (
    <ul className="flex flex-col justify-center">
      {articles.map((article) => (
        <li key={article.id} className="border-t border-rule-strong py-4 first:border-t-0">
          <StoryLine article={article} />
        </li>
      ))}
    </ul>
  )
}
