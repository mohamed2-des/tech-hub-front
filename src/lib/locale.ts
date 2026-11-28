import { LangValue } from '@/types/enums'
import { localeStorage } from './storage'

export type Locale = 'ar' | 'en'

export const SUPPORTED_LOCALES: readonly Locale[] = ['ar', 'en']
export const DEFAULT_LOCALE: Locale = 'ar'

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/** Current UI locale; sent to the backend as `Accept-Language` (SetApiLocale middleware). */
export function getLocale(): Locale {
  const stored = localeStorage.get()
  return isLocale(stored) ? stored : DEFAULT_LOCALE
}

export function applyLocale(locale: Locale) {
  localeStorage.set(locale)
  document.documentElement.lang = locale
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
}

/** Backend stores `users.lang` as 1 = ar, 2 = en. */
export const localeToLang = (locale: Locale): LangValue =>
  locale === 'ar' ? LangValue.AR : LangValue.EN

export const langToLocale = (lang: number | null | undefined): Locale =>
  lang === LangValue.EN ? 'en' : 'ar'
