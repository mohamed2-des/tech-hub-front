import { LangValue } from '@/types/enums'
import type { Article } from '@/types/models'

export function formatDate(iso: string, locale: string, withTime = false) {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}),
  }).format(new Date(iso))
}

/** lang/dir attributes for article text written in a language other than the UI's. */
export function textLangProps(article: Article) {
  return article.lang === LangValue.EN ? ({ lang: 'en', dir: 'ltr' } as const) : ({ lang: 'ar', dir: 'rtl' } as const)
}
