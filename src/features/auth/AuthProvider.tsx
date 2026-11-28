import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { UNAUTHORIZED_EVENT } from '@/api/client'
import { queryKeys } from '@/api/queryKeys'
import { authService } from '@/api/services/auth.service'
import { tokenStorage } from '@/lib/storage'
import type { AuthPayload } from '@/types'
import { AuthContext, type AuthContextValue } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [token, setToken] = useState<string | null>(() => tokenStorage.get())

  const profileQuery = useQuery({
    queryKey: queryKeys.auth.profile,
    queryFn: async () => (await authService.getProfile()).data,
    enabled: !!token,
    staleTime: 5 * 60_000,
  })

  const clearSession = useCallback(() => {
    tokenStorage.clear()
    setToken(null)
    queryClient.clear()
  }, [queryClient])

  const setSession = useCallback(
    (payload: AuthPayload) => {
      if (payload.token) {
        tokenStorage.set(payload.token)
        setToken(payload.token)
      }
      queryClient.setQueryData(queryKeys.auth.profile, payload)
    },
    [queryClient],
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

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user: profileQuery.data?.user ?? null,
      userType: profileQuery.data?.type ?? null,
      isAuthenticated: !!token,
      isLoading: !!token && profileQuery.isPending,
      setSession,
      clearSession,
      logout,
    }),
    [token, profileQuery.data, profileQuery.isPending, setSession, clearSession, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
