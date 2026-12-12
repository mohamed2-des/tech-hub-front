import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { UserMenu } from '@/features/auth/UserMenu'
import { useLocale } from '@/features/locale/LocaleContext'
import { useUpdateProfile } from '@/hooks/api/useAccountApi'
import { useArticleCategories, useArticles } from '@/hooks/api/useWebApi'
import { localeToLang } from '@/lib/locale'
import { useTheme } from '@/lib/theme'
import { textLangProps } from './format'
import { Brand, MailIcon, MoonIcon, SearchIcon, SunIcon } from './parts'

const WRAP = 'mx-auto max-w-[80rem] px-5 sm:px-10'

/** The line above the masthead: date and live time, and the most engaged article. */
export function UtilityBar() {
  const { t } = useLocale()
  const top = useArticles({ sort: 'popular', per_page: 5 }).data?.items[0]
  const trending = top && top.likes_count + top.comments_count > 0 ? top : null

  return (
    <div className="border-b border-rule-strong text-[0.8125rem]">
      <div className={`${WRAP} flex h-10 items-center justify-between gap-6`}>
        <LiveDate />
        {trending && (
          <p className="hidden min-w-0 items-center gap-2 md:flex">
            <span className="shrink-0 font-medium text-accent">{t('trending')}</span>
            <Link to={`/articles/${trending.slug}`} {...textLangProps(trending)} className="truncate hover:underline">
              {trending.title}
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}

/** Today's date and a clock that ticks every second, in the page's language and digits. */
function LiveDate() {
  const { locale } = useLocale()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    // Line the ticks up with the real second so the display never skips one
    let timer = 0
    const tick = () => {
      setNow(new Date())
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000))
    }
    timer = window.setTimeout(tick, 1000 - (Date.now() % 1000))
    return () => window.clearTimeout(timer)
  }, [])

  const tag = locale === 'ar' ? 'ar-EG' : 'en-GB'
  const date = new Intl.DateTimeFormat(tag, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now)
  const time = new Intl.DateTimeFormat(tag, { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: locale === 'ar' }).format(now)

  return (
    <p className="tabular flex shrink-0 items-center gap-2 text-ink-soft">
      <span className="hidden sm:inline">{date}</span>
      <span className="sm:hidden">{new Intl.DateTimeFormat(tag, { weekday: 'short', day: 'numeric', month: 'short' }).format(now)}</span>
      <span aria-hidden="true" className="text-rule-strong">|</span>
      {/* Not announced: a screen reader would read it every second */}
      <time dateTime={now.toISOString()} className="font-medium text-ink">
        {time}
      </time>
    </p>
  )
}

/** Switches the interface language; a signed-in reader's choice is saved too. */
function LanguageToggle() {
  const { t, locale, setLocale } = useLocale()
  const { isAuthenticated } = useAuth()
  const saveProfile = useUpdateProfile()
  const next = locale === 'ar' ? 'en' : 'ar'

  function switchLanguage() {
    setLocale(next)
    // Saved for emails and their next sign-in
    if (isAuthenticated) saveProfile.mutate({ lang: localeToLang(next) })
  }

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={t('switchLanguageLabel')}
      title={t('switchLanguageLabel')}
      lang={next}
      className="cursor-pointer rounded-full p-1.5 text-[0.8125rem] font-medium sm:p-2 text-ink-soft transition-colors hover:bg-wash hover:text-ink"
    >
      <span className="hidden sm:inline">{t('switchLanguage')}</span>
      {/* Short form on phones, where the header has little room */}
      <span className="sm:hidden">{next === 'en' ? 'EN' : 'ع'}</span>
    </button>
  )
}

/** Shows the mode it switches to: a moon by day, a sun by night. */
function ThemeToggle() {
  const { t } = useLocale()
  const { theme, toggleTheme } = useTheme()
  const label = t(theme === 'dark' ? 'switchToLight' : 'switchToDark')

  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="cursor-pointer rounded-full p-1.5 text-ink-soft transition-colors hover:bg-wash hover:text-ink sm:p-2">
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

/**
 * Logo, search field, mode and language, newsletter and the account. Stays at the top while reading.
 * Laid out left-to-right in both languages (logo always on the left), unlike the rest of the page.
 */
export function Masthead() {
  const { t } = useLocale()
  const { user, isAuthenticated } = useAuth()
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-30 border-b border-rule-strong bg-ground">
      <div dir="ltr" className={`${WRAP} flex h-16 items-center justify-between gap-3 sm:h-[4.5rem] sm:gap-8`}>
        <Brand />

        {/* The search page has its own field */}
        {pathname !== '/search' && <SearchField />}

        <div className="flex shrink-0 items-center gap-x-2 text-sm sm:gap-x-5">
          {/* Always within reach, even far down an article */}
          <div className="-mx-1 flex items-center">
            <Link to="/search" aria-label={t('search.open')} title={t('search.open')} className="rounded-full p-1.5 text-ink-soft transition-colors hover:bg-wash hover:text-ink sm:p-2 md:hidden">
              <SearchIcon />
            </Link>
            <ThemeToggle />
            <LanguageToggle />
          </div>
          {/* A soft blue pill, so it reads as an action without competing with "create account" */}
          <Link
            to="/#newsletter"
            className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-accent/25 bg-accent/10 px-4 py-2.5 font-medium text-accent transition-colors duration-200 hover:border-accent/40 hover:bg-accent/15 lg:inline-flex"
          >
            <MailIcon />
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
              <Link to="/register" className="whitespace-nowrap rounded-full bg-button px-3.5 py-2 font-medium text-cream transition-colors duration-200 hover:bg-button-deep sm:px-4 sm:py-2.5">
                {/* A short label on phones, where the row is tight */}
                <span className="hidden sm:inline">{t('account.cta')}</span>
                <span className="sm:hidden">{t('account.ctaShort')}</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function SearchField() {
  const { t, dir } = useLocale()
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
      // The field itself reads in the page's language, inside the fixed row
      dir={dir}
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
