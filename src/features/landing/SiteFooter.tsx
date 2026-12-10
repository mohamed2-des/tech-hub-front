import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'
import { useLocale } from '@/features/locale/LocaleContext'
import { useArticleCategories } from '@/hooks/api/useWebApi'
import { WithBrand } from './parts'

/** The brown footer: the wordmark, then the sections, reading links and the reader's account. */
export function SiteFooter() {
  const { t } = useLocale()
  const { isAuthenticated } = useAuth()
  const tracks = useArticleCategories().data ?? []
  const [year] = useState(() => new Date().getFullYear())

  const account = isAuthenticated
    ? [
        { to: '/library', label: t('menu.library') },
        { to: '/account', label: t('menu.account') },
      ]
    : [
        { to: '/login', label: t('signIn') },
        { to: '/register', label: t('account.cta') },
      ]
  const columns = [
    { title: t('nav.label'), links: tracks.map((c) => ({ to: `/?category=${encodeURIComponent(c.slug)}`, label: c.name })) },
    {
      title: t('footer.read'),
      links: [
        { to: '/?feed=all', label: t('latest.title') },
        { to: '/search', label: t('search.title') },
        { to: '/#newsletter', label: t('subscribe') },
      ],
    },
    { title: t('footer.account'), links: account },
  ].filter((column) => column.links.length > 0)

  return (
    <footer className="bg-board text-paper [&_:focus-visible]:outline-paper">
      <div className="mx-auto max-w-[80rem] px-5 sm:px-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-14 md:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" lang="en" dir="ltr" className="inline-block text-[1.75rem] font-bold leading-none tracking-[-0.03em]">
              Tech Hub
            </Link>
            <p className="mt-4 max-w-[20rem] text-[0.9375rem] leading-relaxed text-board-soft">{t('tagline')}</p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-[0.9375rem] font-bold">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-block py-1.5 text-[0.875rem] text-board-soft transition-colors hover:text-paper">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t border-paper/15 py-6 text-[0.8125rem] text-board-soft">
          <WithBrand text={t('rights')} /> <bdi className="tabular">© {year}</bdi>
        </p>
      </div>
    </footer>
  )
}
