import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { UserMenu } from '@/features/auth/UserMenu'
import { useLocale } from '@/features/locale/LocaleContext'
import { useUpdateProfile } from '@/hooks/api/useAccountApi'
import { useArticleCategories, useArticles } from '@/hooks/api/useWebApi'
import { localeToLang } from '@/lib/locale'
import { textLangProps } from './format'
import { SearchIcon } from './parts'

const WRAP = 'mx-auto max-w-[80rem] px-5 sm:px-10'

/** The line above the masthead: today's date, the most engaged article, the language switch. */
export function UtilityBar() {
  const { t, locale, setLocale } = useLocale()
  const { isAuthenticated } = useAuth()
  const saveProfile = useUpdateProfile()
  const top = useArticles({ sort: 'popular', per_page: 5 }).data?.items[0]
  const trending = top && top.likes_count + top.comments_count > 0 ? top : null
  const [now] = useState(() => new Date())
  const today = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now)

  function switchLanguage() {
    const next = locale === 'ar' ? 'en' : 'ar'
    setLocale(next)
    // A signed-in reader's choice is also saved, for emails and their next sign-in
    if (isAuthenticated) saveProfile.mutate({ lang: localeToLang(next) })
  }

  return (
    <div className="border-b border-rule-strong text-[0.8125rem]">
      <div className={`${WRAP} flex h-10 items-center justify-between gap-6`}>
        <p className="tabular shrink-0 text-ink-soft">{today}</p>
        {trending && (
          <p className="hidden min-w-0 items-center gap-2 md:flex">
            <span className="shrink-0 font-medium text-accent">{t('trending')}</span>
            <Link to={`/articles/${trending.slug}`} {...textLangProps(trending)} className="truncate hover:underline">
              {trending.title}
            </Link>
          </p>
        )}
        <button
          type="button"
          onClick={switchLanguage}
          aria-label={t('switchLanguageLabel')}
          lang={locale === 'ar' ? 'en' : 'ar'}
          className="-me-2 shrink-0 cursor-pointer px-2 py-2 font-medium text-ink-soft transition-colors hover:text-ink"
        >
          {t('switchLanguage')}
        </button>
      </div>
    </div>
  )
}

/** Wordmark, search field, newsletter and the account. Stays at the top while reading. */
export function Masthead() {
  const { t } = useLocale()
  const { user, isAuthenticated } = useAuth()
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-30 border-b border-rule-strong bg-ground">
      <div className={`${WRAP} flex h-16 items-center justify-between gap-5 sm:h-[4.5rem] sm:gap-8`}>
        <Link to="/" className="shrink-0 whitespace-nowrap text-[1.6rem] font-bold leading-none tracking-[-0.03em] sm:text-[1.9rem]" lang="en" dir="ltr">
          Tech Hub
        </Link>

        {/* The search page has its own field */}
        {pathname !== '/search' && <SearchField />}

        <div className="flex shrink-0 items-center gap-x-4 text-sm sm:gap-x-6">
          <Link to="/search" aria-label={t('search.open')} title={t('search.open')} className="-m-2 p-2 text-ink-soft transition-colors hover:text-ink md:hidden">
            <SearchIcon />
          </Link>
          <Link to="/#newsletter" className="hidden whitespace-nowrap font-medium text-accent transition-colors hover:text-accent-deep lg:inline">
            {t('subscribe')}
          </Link>
          {isAuthenticated ? (
            // The avatar appears once the profile has loaded
            user && <UserMenu user={user} />
          ) : (
            <>
              <Link to="/login" className="hidden whitespace-nowrap text-ink-soft transition-colors hover:text-ink sm:inline">
                {t('signIn')}
              </Link>
              <Link to="/register" className="whitespace-nowrap rounded-full bg-button px-4 py-2.5 font-medium text-paper transition-colors duration-200 hover:bg-button-deep">
                {t('account.cta')}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function SearchField() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [term, setTerm] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const q = term.trim()
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
    setTerm('')
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className="hidden min-w-0 max-w-[30rem] flex-1 items-center rounded-full border border-rule-strong bg-paper ps-5 pe-1.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent md:flex"
    >
      <input
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        aria-label={t('search.label')}
        placeholder={t('search.placeholder')}
        autoComplete="off"
        maxLength={100}
        className="h-11 min-w-0 flex-1 bg-transparent text-[0.9375rem] outline-none placeholder:text-ink-soft [&::-webkit-search-cancel-button]:appearance-none"
      />
      <button type="submit" aria-label={t('search.open')} className="cursor-pointer rounded-full p-2 text-ink-soft transition-colors hover:text-ink">
        <SearchIcon />
      </button>
    </form>
  )
}

/** The front page and every section, with the current one underlined. */
export function SectionNav() {
  const { t } = useLocale()
  const tracks = useArticleCategories().data ?? []
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const category = params.get('category')
  const home = pathname === '/'

  const links = [
    { key: '/', to: '/', label: t('nav.home'), current: home && !category && !params.get('feed') },
    ...tracks.map((track) => ({ key: track.slug, to: `/?category=${encodeURIComponent(track.slug)}`, label: track.name, current: home && category === track.slug })),
  ]

  return (
    <nav aria-label={t('nav.label')} className="border-b border-rule-strong">
      <ul className={`${WRAP} flex gap-7 overflow-x-auto text-[0.9375rem] [scrollbar-width:none] sm:gap-9`}>
        {links.map((link) => (
          <li key={link.key} className="shrink-0">
            <Link
              to={link.to}
              aria-current={link.current ? 'page' : undefined}
              className="block border-b-2 border-transparent py-3 text-ink-soft transition-colors hover:text-ink aria-[current=page]:border-accent aria-[current=page]:font-medium aria-[current=page]:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
