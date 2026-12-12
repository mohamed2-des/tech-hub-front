import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { CardActions } from '@/features/article/CardActions'
import { trackColor } from '@/features/article/track'
import { formatWhen, textLangProps } from '@/features/landing/format'
import { StoryMeta, useAuthorName } from '@/features/landing/parts'
import { useLocale } from '@/features/locale/LocaleContext'
import type { Article } from '@/types/models'
import { trackStyle } from './trackStyle'

const href = (article: Article) => `/articles/${article.slug}`

/** Stretches a title's link over its whole card; the card's controls sit above it (z-10). */
const STRETCHED =
  'outline-none after:absolute after:inset-0 after:z-0 after:rounded-[14px] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent'

/**
 * Cards never clip their overflow (the share menu opens past the edge), and a card with an
 * open menu rises above its neighbours.
 */
const CARD = 'group relative has-[[aria-expanded=true]]:z-20'

/** The clipping card: framed cover, title, excerpt, source, then the article's actions. */
export function ArticleCard({ article, actions = true }: { article: Article; actions?: boolean }) {
  const author = useAuthorName(article)
  return (
    <article
      style={trackStyle(article)}
      className={`${CARD} reveal flex h-full flex-col rounded-[14px] border border-rule-strong bg-paper p-2 transition-[translate,box-shadow,border-color] duration-300 ease-(--ease-out-expo) hover:border-accent/30 hover:shadow-lift motion-safe:hover:-translate-y-1`}
    >
      <div className="relative">
        <Cover article={article} className="aspect-[16/9] rounded-[8px]" />
        <TrackChip article={article} className="absolute start-2.5 top-2.5" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 px-3 pb-3 pt-4">
        <h3 {...textLangProps(article)} className="line-clamp-3 text-pretty text-start text-[1.125rem] font-bold leading-[1.55] transition-colors duration-200 group-hover:text-accent">
          <Link to={href(article)} className={STRETCHED}>
            {article.title}
          </Link>
        </h3>
        {article.excerpt && (
          <p {...textLangProps(article)} className="line-clamp-2 text-start font-serif text-[1rem] leading-[1.75] text-ink-soft">
            {article.excerpt}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
          {author && <bdi className="max-w-full truncate text-[0.8125rem] font-medium text-teal">{author}</bdi>}
          <StoryMeta article={article} />
        </div>
        {actions && (
          <div className="border-t border-rule pt-3">
            <CardActions article={article} />
          </div>
        )}
      </div>
    </article>
  )
}

/** A picture card: the cover fills it and the title sits on a dark foot. Its height comes from `className`. */
export function PictureCard({ article, large = false, className = '' }: { article: Article; large?: boolean; className?: string }) {
  const { locale } = useLocale()
  return (
    <article style={trackStyle(article)} className={`${CARD} reveal isolate flex flex-col justify-end rounded-[14px] text-cream transition-[translate,box-shadow] duration-300 ease-(--ease-out-expo) hover:shadow-lift motion-safe:hover:-translate-y-1 ${className}`}>
      <CoverBackdrop article={article} foot={large ? 'half' : 'deep'} />
      <TrackChip article={article} className="absolute start-3 top-3" />
      <div className={large ? 'p-5 sm:p-6' : 'p-4'}>
        <h3
          {...textLangProps(article)}
          className={`text-pretty text-start font-bold ${large ? 'line-clamp-4 text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.45]' : 'line-clamp-3 text-[0.9375rem] leading-[1.5] sm:text-[1rem]'}`}
        >
          <Link to={href(article)} className={STRETCHED}>
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.8125rem] text-board-soft">{formatWhen(article.published_at, locale)}</p>
        <div className={`mt-3 ${large ? '' : 'hidden sm:block'}`}>
          <CardActions article={article} tone="dark" />
        </div>
      </div>
    </article>
  )
}

/** One line of a list: a small cover, the title, and when it was published. `rank` leads with its number, `showTrack` names the section instead of the date. */
export function StoryLine({ article, rank, showTrack = false }: { article: Article; rank?: string; showTrack?: boolean }) {
  const { locale } = useLocale()
  return (
    <article style={trackStyle(article)} className="group relative flex items-center gap-4">
      {rank ? (
        <span className="tabular w-6 shrink-0 text-center text-[1.625rem] font-bold leading-none text-accent">{rank}</span>
      ) : (
        <Cover article={article} plain className="h-[4.5rem] w-24 shrink-0 rounded-[8px]" />
      )}
      <div className="min-w-0 flex-1">
        <h3 {...textLangProps(article)} className="line-clamp-2 text-start text-[0.9375rem] font-medium leading-[1.55] decoration-1 underline-offset-4 group-hover:underline">
          <Link to={href(article)} className={STRETCHED}>
            {article.title}
          </Link>
        </h3>
        <p className="mt-1 truncate text-[0.8125rem] text-ink-soft">
          {showTrack && article.category ? <span className="font-medium text-track">{article.category.name}</span> : formatWhen(article.published_at, locale)}
        </p>
      </div>
      {rank && <Cover article={article} plain className="h-14 w-16 shrink-0 rounded-[8px]" />}
    </article>
  )
}

/** The category chip in its track colour. */
export function TrackChip({ article, className = '' }: { article: Article; className?: string }) {
  const { t } = useLocale()
  return (
    <span style={{ '--track': trackColor(article.category) } as CSSProperties} className={`inline-flex w-fit items-center rounded-full bg-[var(--track)] px-3 py-1.5 text-[0.75rem] font-medium leading-none text-cream ${className}`}>
      {article.category?.name ?? t('team')}
    </span>
  )
}

/** How far up the brown foot reaches. Small cards need `deep`: their text covers most of the picture. */
const FOOT = {
  half: 'from-25% via-board/85 via-50% to-board/5',
  deep: 'from-42% via-board/90 via-56% to-board/5',
} as const

/** A cover behind light text, with a brown foot dark enough to read on even over a busy picture. */
export function CoverBackdrop({ article, eager = false, foot = 'half', className = 'rounded-[14px]' }: { article: Article; eager?: boolean; foot?: keyof typeof FOOT; className?: string }) {
  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden bg-board ${className}`}>
      {/* `deep` keeps the picture in the part that stays visible; 2px short so it never peeks out under the foot */}
      <Cover article={article} plain eager={eager} className={foot === 'deep' ? 'h-[60%]' : 'h-[calc(100%-2px)]'} />
      <div className={`absolute inset-0 bg-linear-to-t from-board ${FOOT[foot]}`} />
    </div>
  )
}

/**
 * The cover, printed in a warm tone that returns to full colour under the pointer. Without a
 * picture: a panel in the track colour, naming the category unless `plain`.
 */
export function Cover({ article, className = '', eager = false, plain = false }: { article: Article; className?: string; eager?: boolean; plain?: boolean }) {
  if (article.cover) {
    return (
      <div className={`overflow-hidden bg-wash ${className}`}>
        <img src={article.cover} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="cover-print block h-full w-full object-cover" />
      </div>
    )
  }
  return (
    <div aria-hidden="true" style={trackStyle(article)} className={`flex items-end overflow-hidden bg-[var(--track)] p-4 ${className}`}>
      {!plain && <span className="text-[clamp(1.25rem,3vw,2rem)] font-bold leading-tight text-cream">{article.category?.name ?? 'Tech Hub'}</span>}
    </div>
  )
}

/** Placeholder cards while the first page loads, in the card's own shape. */
export function ArticleCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col rounded-[14px] border border-rule-strong bg-paper p-2 motion-safe:animate-pulse">
      <div className="aspect-[16/9] rounded-[8px] bg-rule" />
      <div className="flex flex-col gap-3 px-3 pb-4 pt-5">
        <span className="h-5 w-11/12 rounded-full bg-rule" />
        <span className="h-5 w-2/3 rounded-full bg-rule" />
        <span className="mt-2 h-3 w-32 rounded-full bg-rule" />
      </div>
    </div>
  )
}
