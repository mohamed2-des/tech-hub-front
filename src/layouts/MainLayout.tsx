import { Outlet } from 'react-router-dom'
import { VerifyBanner } from '@/features/auth/VerifyBanner'
import { Masthead } from '@/features/landing/Masthead'
import { SiteFooter } from '@/features/landing/SiteFooter'
import { OfflineBand } from '@/features/offline/OfflineBand'
import { OfflineSync } from '@/features/offline/OfflineSync'

export default function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Masthead />
      <OfflineBand />
      <VerifyBanner />
      <OfflineSync />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
