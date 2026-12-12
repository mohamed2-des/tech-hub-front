import { Link } from 'react-router-dom'
import { CommentIcon, HeartIcon } from '@/features/article/icons'
import { useLocale } from '@/features/locale/LocaleContext'
import { ArticleSource } from '@/types/enums'
import type { Article } from '@/types/models'
import { formatReadingTime } from '@/lib/i18n'
import { formatDate } from './format'
import { WORDMARK_HUB, WORDMARK_TECH, WORDMARK_WIDTH } from './wordmark'

/** Renders a localized string, setting `{brand}` as one unbreakable, direction-isolated unit. */
export function WithBrand({ text }: { text: string }) {
  const [before, after] = text.split('{brand}')
  if (after === undefined) return <>{text}</>
  return (
    <>
      {before}
      <bdi className="whitespace-nowrap">Tech Hub</bdi>
      {after}
    </>
  )
}

/** Authored arrow; points toward the reading direction's end. */
export function ArrowIcon({ className = '' }: { className?: string }) {
  const { dir } = useLocale()
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-[1em] w-[1em] ${dir === 'rtl' ? '-scale-x-100' : ''} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

/** Authored magnifier, same 1.75 stroke as ArrowIcon; the handle leans toward the reading direction's end. */
/** The logo mark (Concept A): two bars around a ringed teal dot, on the blue rounded square. */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect width="512" height="512" rx="120" fill="#1e6fe8" />
      <rect x="119" y="122" width="73" height="271" rx="36.5" fill="#fff" />
      <rect x="320" y="122" width="73" height="271" rx="36.5" fill="#fff" />
      <circle cx="256" cy="258" r="67" fill="#fff" />
      <circle cx="256" cy="258" r="33.5" fill="#2ee6d6" />
    </svg>
  )
}

/**
 * Mark + "TechHub" wordmark: one fixed lockup in both languages, never mirrored (always mark first,
 * then the name). Only as wide as itself (w-fit), so in an Arabic column it sits at the start, on the right.
 * Brand colours from the logo sheet; `onBoard` is for the dark footer.
 */
export function Brand({ onBoard = false, size = 'masthead' }: { onBoard?: boolean; size?: 'masthead' | 'footer' }) {
  const big = size === 'masthead'
  return (
    <Link to="/" aria-label="Tech Hub" dir="ltr" className={`flex w-fit shrink-0 items-center ${big ? 'gap-2 sm:gap-2.5' : 'gap-2.5'}`}>
      {/* Smaller on phones, so the header row still fits a 375px screen */}
      <LogoMark className={big ? 'h-8 w-8 sm:h-10 sm:w-10' : 'h-10 w-10'} />
      <Wordmark onBoard={onBoard} className={big ? 'h-4 sm:h-6' : 'h-6'} />
    </Link>
  )
}

/** The traced wordmark. "Tech" in ink (light on dark), "Hub" in the brand blue (its light step on dark). */
function Wordmark({ onBoard, className }: { onBoard: boolean; className: string }) {
  return (
    <svg viewBox={`0 0 ${WORDMARK_WIDTH} 100`} aria-hidden="true" className={`w-auto shrink-0 ${className}`}>
      <path fillRule="evenodd" d={WORDMARK_TECH} className={onBoard ? 'fill-[#e3e6eb]' : 'fill-[#0d112b] dark:fill-[#e3e6eb]'} />
      <path fillRule="evenodd" d={WORDMARK_HUB} className={onBoard ? 'fill-[#5aa9ff]' : 'fill-[#1e6fe8] dark:fill-[#5aa9ff]'} />
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2Z" />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M18.4 5.6l-1.3 1.3M6.9 17.1l-1.3 1.3" />
    </svg>
  )
}

export function SearchIcon({ className = '' }: { className?: string }) {
  const { dir } = useLocale()
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-5 w-5 ${dir === 'rtl' ? '-scale-x-100' : ''} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 20 20" />
    </svg>
  )
}

const isTeam = (article: Article) => article.source.id === ArticleSource.MANUAL

/** Who published it: the team, or the outside source an RSS item came from. */
export function useAuthorName(article: Article) {
  const { t } = useLocale()
  return isTeam(article) ? t('team') : (article.source_name ?? '')
}

/** Date · reading time (or "summary" for imported items that only carry an excerpt). */
export function StoryMeta({ article, withCounts = false }: { article: Article; withCounts?: boolean }) {
  const { t, locale } = useLocale()
  const parts = [
    formatDate(article.published_at, locale),
    article.reading_minutes ? formatReadingTime(article.reading_minutes, locale) : isTeam(article) ? null : t('summaryOnly'),
  ].filter(Boolean)
  const number = (n: number) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(n)

  return (
    <p className={`tabular flex flex-wrap items-center gap-x-2 text-[0.8125rem] text-ink-soft`}>
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-x-2">
          {i > 0 && <span aria-hidden="true">·</span>}
          {part}
        </span>
      ))}
      {/* Story rows show engagement once there is some; zero stays silent */}
      {withCounts && article.likes_count > 0 && (
        <span className="ms-2 flex items-center gap-1" aria-label={`${t('actions.like')}: ${number(article.likes_count)}`}>
          <HeartIcon className="h-3.5 w-3.5" />
          {number(article.likes_count)}
        </span>
      )}
      {withCounts && article.comments_count > 0 && (
        <span className="ms-2 flex items-center gap-1" aria-label={`${t('actions.comments')}: ${number(article.comments_count)}`}>
          <CommentIcon className="h-3.5 w-3.5" />
          {number(article.comments_count)}
        </span>
      )}
    </p>
  )
}
