import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { UNAUTHORIZED_EVENT } from '@/api/client'
import { queryKeys } from '@/api/queryKeys'
import { authService } from '@/api/services/auth.service'
import { useLocale } from '@/features/locale/LocaleContext'
import { langToLocale } from '@/lib/locale'
import { clearSavedArticles } from '@/lib/offline/savedArticles'
import { profileStorage, tokenStorage } from '@/lib/storage'
import type { AuthSession, User } from '@/types'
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

  // The last loaded profile stands in while /auth/me can't answer (offline, or still loading)
  const [storedProfile, setStoredProfile] = useState<User | null>(() => (token ? profileStorage.get<User>() : null))
  useEffect(() => {
    if (meQuery.data) profileStorage.set(meQuery.data)
  }, [meQuery.data])

  const clearSession = useCallback(() => {
    tokenStorage.clear()
    profileStorage.clear()
    setToken(null)
    setStoredProfile(null)
    // Saved copies belong to this reader: they leave the device with the session
    void clearSavedArticles()
    queryClient.removeQueries({ queryKey: queryKeys.auth.me })
    queryClient.removeQueries({ queryKey: queryKeys.articles.forYouAll })
    // Article rows carry the reader's like/save state: drop it with the session
    queryClient.invalidateQueries({ queryKey: queryKeys.articles.all })
  }, [queryClient])

  const setSession = useCallback(
    (session: AuthSession) => {
      tokenStorage.set(session.token)
      setToken(session.token)
      queryClient.setQueryData(queryKeys.auth.me, session.user)
      // Refetch article rows so they carry this reader's like/save state
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.all })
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
    const user = token ? (meQuery.data ?? storedProfile) : null
    return {
      token,
      user,
      isAuthenticated: !!token,
      isVerified: !!user?.email_verified,
      isLoading: !!token && meQuery.isPending && !storedProfile,
      setSession,
      clearSession,
      logout,
    }
  }, [token, meQuery.data, meQuery.isPending, storedProfile, setSession, clearSession, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
