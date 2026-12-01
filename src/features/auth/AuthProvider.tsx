import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { UNAUTHORIZED_EVENT } from '@/api/client'
import { queryKeys } from '@/api/queryKeys'
import { authService } from '@/api/services/auth.service'
import { useLocale } from '@/features/locale/LocaleContext'
import { langToLocale } from '@/lib/locale'
import { tokenStorage } from '@/lib/storage'
import type { AuthSession } from '@/types'
import { AuthContext, type AuthContextValue } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const { locale, setLocale } = useLocale()
  const [token, setToken] = useState<string | null>(() => tokenStorage.get())

  const meQuery = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => (await authService.me()).data,
    enabled: !!token,
    staleTime: 5 * 60_000,
  })

  const clearSession = useCallback(() => {
    tokenStorage.clear()
    setToken(null)
    queryClient.removeQueries({ queryKey: queryKeys.auth.me })
    queryClient.removeQueries({ queryKey: queryKeys.articles.forYouAll })
  }, [queryClient])

  const setSession = useCallback(
    (session: AuthSession) => {
      tokenStorage.set(session.token)
      setToken(session.token)
      queryClient.setQueryData(queryKeys.auth.me, session.user)
      // A reader's saved language wins when they sign in
      const preferred = langToLocale(session.user.lang)
      if (preferred !== locale) setLocale(preferred)
    },
    [queryClient, locale, setLocale],
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } finally {
      clearSession()
    }
  }, [clearSession])

  // The axios interceptor fires this on any 401 for an authenticated request
  useEffect(() => {
    window.addEventListener(UNAUTHORIZED_EVENT, clearSession)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, clearSession)
  }, [clearSession])

  const value = useMemo<AuthContextValue>(() => {
    const user = token ? (meQuery.data ?? null) : null
    return {
      token,
      user,
      isAuthenticated: !!token,
      isVerified: !!user?.email_verified,
      isLoading: !!token && meQuery.isPending,
      setSession,
      clearSession,
      logout,
    }
  }, [token, meQuery.data, meQuery.isPending, setSession, clearSession, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
