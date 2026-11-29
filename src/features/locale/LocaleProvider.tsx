import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { translate, type MessageKey } from '@/lib/i18n'
import { applyLocale, getLocale, type Locale } from '@/lib/locale'
import { LocaleContext, type LocaleContextValue } from './LocaleContext'

export function LocaleProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [locale, setLocaleState] = useState<Locale>(() => getLocale())

  const setLocale = useCallback(
    (next: Locale) => {
      applyLocale(next)
      setLocaleState(next)
      // Responses are localized through Accept-Language
      queryClient.invalidateQueries()
    },
    [queryClient],
  )

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: locale === 'ar' ? 'rtl' : 'ltr',
      setLocale,
      t: (key: MessageKey) => translate(locale, key),
    }),
    [locale, setLocale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
