import { LangValue } from '@/types/enums'
import { formatRelativeTime } from '@/lib/i18n'
import type { Locale } from '@/lib/locale'
import type { Article } from '@/types/models'

export function formatDate(iso: string, locale: string, withTime = false) {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}),
  }).format(new Date(iso))
}

/** Short of 7 days, where the relative form would round up to a full date */
const WEEK_MS = 6.5 * 24 * 60 * 60_000

/** For lists: "5 days ago" within a week, then the day and month. */
export function formatWhen(iso: string, locale: Locale) {
  return Date.now() - new Date(iso).getTime() < WEEK_MS ? formatRelativeTime(iso, locale) : formatDate(iso, locale)
}

/** lang/dir attributes for article text written in a language other than the UI's. */
export function textLangProps(article: Article) {
  return article.lang === LangValue.EN ? ({ lang: 'en', dir: 'ltr' } as const) : ({ lang: 'ar', dir: 'rtl' } as const)
}
