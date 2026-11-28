import { createContext, useContext } from 'react'
import type { AuthPayload, RoleType, User } from '@/types'

export interface AuthContextValue {
  token: string | null
  /** Filled for clients only (backend LoginResource returns user = null for other types). */
  user: User | null
  userType: RoleType | null
  isAuthenticated: boolean
  /** True while the profile is loading for an existing token. */
  isLoading: boolean
  /** Store the session returned by login (token + user). */
  setSession: (payload: AuthPayload) => void
  /** Drop the local session without calling the API. */
  clearSession: () => void
  /** Call /auth/logout, then drop the local session. */
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
