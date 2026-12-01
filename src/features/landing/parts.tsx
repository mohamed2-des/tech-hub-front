import { CommentIcon, HeartIcon } from '@/features/article/icons'
import { useLocale } from '@/features/locale/LocaleContext'
import { ArticleSource } from '@/types/enums'
import type { Article } from '@/types/models'
import { formatReadingTime } from '@/lib/i18n'
import { formatDate } from './format'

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

/** Round monogram standing in for an author photo: ink for the team, grey for outside sources. */
export function Avatar({ article, size = 'sm' }: { article: Article; size?: 'sm' | 'lg' }) {
  const name = useAuthorName(article)
  const team = isTeam(article)
  const letter = team ? 'T' : name.trim().charAt(0).toUpperCase()
  const dims = size === 'lg' ? 'h-11 w-11 text-base' : 'h-6 w-6 text-[0.7rem]'
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-medium ${dims} ${
        team ? 'bg-ink text-white' : 'bg-rule-strong text-ink'
      }`}
    >
      {letter}
    </span>
  )
}

/** Avatar · author · "in" category — the line Medium sets above a story title. */
export function AuthorLine({ article }: { article: Article }) {
  const name = useAuthorName(article)
  return (
    <p className="flex min-w-0 items-center gap-2 text-[0.8125rem] text-ink">
      <Avatar article={article} />
      <bdi className="truncate font-medium">{name}</bdi>
      {article.category && (
        <>
          <span aria-hidden="true" className="text-ink-soft">
            ·
          </span>
          <span className="truncate text-ink-soft">{article.category.name}</span>
        </>
      )}
    </p>
  )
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
    <p className="tabular flex flex-wrap items-center gap-x-2 text-[0.8125rem] text-ink-soft">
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
