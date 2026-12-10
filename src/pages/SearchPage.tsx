import { useEffect, useState } from 'react'
import { LangFilter } from '@/features/feed/LangFilter'
import { StoryList } from '@/features/feed/StoryList'
import { useFeedFilters } from '@/features/feed/useFeedFilters'
import { SearchIcon } from '@/features/landing/parts'
import { useLocale } from '@/features/locale/LocaleContext'
import { useInfiniteArticles } from '@/hooks/api/useWebApi'
import { formatResultCount } from '@/lib/i18n'

/** Minimum characters before a search runs: one letter matches nearly everything. */
const MIN_QUERY_LENGTH = 2
/** Wait for a pause in typing before querying and updating the URL. */
const DEBOUNCE_MS = 300

export default function SearchPage() {
  const { t, locale } = useLocale()
  const { q, lang, setFilters } = useFeedFilters()
  const [term, setTerm] = useState(q)

  // Typing updates the URL after a short pause, so the results link is always shareable
  useEffect(() => {
    if (term.trim() === q) return
    const id = window.setTimeout(() => setFilters({ q: term.trim() }), DEBOUNCE_MS)
    return () => window.clearTimeout(id)
  }, [term, q, setFilters])

  const query = q.trim()
  const ready = query.length >= MIN_QUERY_LENGTH
  const results = useInfiniteArticles({ search: query, lang: lang ?? undefined }, ready)
  const total = results.data?.pages[0]?.pagination?.total

  return (
    <div className="mx-auto max-w-[80rem] px-5 pb-24 pt-10 sm:px-10 sm:pt-14">
      <title>{query ? `${query} · Tech Hub` : `${t('search.title')} · Tech Hub`}</title>

      <h1 className="text-[clamp(1.85rem,4.5vw,2.625rem)] font-bold leading-[1.35]">{t('search.title')}</h1>

      <form role="search" className="mt-8 max-w-[42.5rem]" onSubmit={(e) => { e.preventDefault(); setFilters({ q: term.trim() }) }} >
        <label htmlFor="search-term" className="sr-only">
          {t('search.label')}
        </label>
        <div className="flex items-center gap-3 rounded-full border border-rule-strong bg-paper px-5 focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-accent">
          <SearchIcon className="shrink-0 text-ink-soft" />
          <input
            id="search-term"
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder={t('search.placeholder')}
            autoFocus
            autoComplete="off"
            enterKeyHint="search"
            maxLength={100}
            className="min-w-0 flex-1 bg-transparent py-3.5 text-[1.0625rem] text-ink outline-none placeholder:text-ink-soft [&::-webkit-search-cancel-button]:appearance-none"
          />
        </div>
      </form>

      <div className="mb-8 mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-rule-strong pb-4">
        <p aria-live="polite" className="tabular text-sm text-ink-soft">
          {ready && total !== undefined ? formatResultCount(total, locale) : !ready ? t('search.hint') : ''}
        </p>
        <LangFilter value={lang} onChange={(next) => setFilters({ lang: next })} />
      </div>

      {ready && <StoryList query={results} empty={t('search.empty')} />}
    </div>
  )
}
