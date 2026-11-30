import { Outlet } from 'react-router-dom'
import { VerifyBanner } from '@/features/auth/VerifyBanner'
import { Masthead } from '@/features/landing/Masthead'
import { SiteFooter } from '@/features/landing/SiteFooter'

export default function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Masthead />
      <VerifyBanner />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
