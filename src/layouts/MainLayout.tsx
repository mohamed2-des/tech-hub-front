import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { VerifyBanner } from '@/features/auth/VerifyBanner'
import { Masthead, SectionNav, UtilityBar } from '@/features/landing/Masthead'
import { SiteFooter } from '@/features/landing/SiteFooter'
import { OfflineBand } from '@/features/offline/OfflineBand'
import { OfflineSync } from '@/features/offline/OfflineSync'
import { HashScrollBehavior, useHashScroll } from './useHashScroll'

export default function MainLayout() {
  useHashScroll()
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-dvh flex-col">
      <UtilityBar />
      <Masthead />
      <SectionNav />
      <OfflineBand />
      <VerifyBanner />
      <OfflineSync />
      {/* Keyed by page, so each new page fades in; filters and tabs on the same page do not */}
      <main key={pathname} className="page-in flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      {/* New pages start at the top; going back returns to where the reader was */}
      <HashScrollBehavior />
      <ScrollRestoration />
    </div>
  )
}
