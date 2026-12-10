import { Outlet, ScrollRestoration } from 'react-router-dom'
import { VerifyBanner } from '@/features/auth/VerifyBanner'
import { Masthead, SectionNav, UtilityBar } from '@/features/landing/Masthead'
import { SiteFooter } from '@/features/landing/SiteFooter'
import { OfflineBand } from '@/features/offline/OfflineBand'
import { OfflineSync } from '@/features/offline/OfflineSync'
import { useHashScroll } from './useHashScroll'

export default function MainLayout() {
  useHashScroll()
  return (
    <div className="flex min-h-dvh flex-col">
      <UtilityBar />
      <Masthead />
      <SectionNav />
      <OfflineBand />
      <VerifyBanner />
      <OfflineSync />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      {/* New pages start at the top; going back returns to where the reader was */}
      <ScrollRestoration />
    </div>
  )
}
