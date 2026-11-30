import { Link } from 'react-router-dom'
import { useLocale } from '@/features/locale/LocaleContext'
import { SearchIcon } from './parts'

/** Slim white top bar: serif wordmark at the start, language · newsletter · account at the end. */
export function Masthead() {
  const { t, locale, setLocale } = useLocale()

  return (
    <header className="sticky top-0 z-20 border-b border-ink bg-paper">
      <div className="mx-auto flex h-[4.5rem] max-w-[84rem] items-center justify-between gap-6 px-5 sm:px-10">
        <Link to="/" className="shrink-0 whitespace-nowrap font-serif text-[1.75rem] font-bold leading-none tracking-[-0.02em] sm:text-[2rem]" lang="en" dir="ltr">
          Tech Hub
        </Link>

        <nav aria-label={t('nav.label')} className="flex items-center gap-x-4 text-sm sm:gap-x-7">
          <Link
            to="/search"
            aria-label={t('search.open')}
            title={t('search.open')}
            className="-m-2 p-2 text-ink-soft transition-colors hover:text-ink"
          >
            <SearchIcon />
          </Link>
          <button
            type="button"
            onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
            aria-label={t('switchLanguageLabel')}
            lang={locale === 'ar' ? 'en' : 'ar'}
            className="cursor-pointer text-ink-soft transition-colors hover:text-ink"
          >
            {t('switchLanguage')}
          </button>
          <a href="/#newsletter" className="hidden text-ink-soft transition-colors hover:text-ink sm:inline">
            {t('subscribe')}
          </a>
          <Link
            to="/login"
            className="whitespace-nowrap rounded-full bg-button px-4 py-2 text-white transition-colors duration-200 hover:bg-black"
          >
            {t('account.cta')}
          </Link>
        </nav>
      </div>
    </header>
  )
}
