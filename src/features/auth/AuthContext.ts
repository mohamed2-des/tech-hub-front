import { createContext, useContext } from 'react'
import type { AuthSession, User } from '@/types'

export interface AuthContextValue {
  token: string | null
  /** The signed-in reader; null for guests and while their profile first loads */
  user: User | null
  isAuthenticated: boolean
  /** Interactions (likes, comments, bookmarks) need a confirmed email */
  isVerified: boolean
  /** True while the profile is loading for an existing token. */
  isLoading: boolean
  /** Store a new session (register, login, Google exchange) and apply the reader's language. */
  setSession: (session: AuthSession) => void
  /** Drop the local session without calling the API. */
  clearSession: () => void
  /** Call /web/auth/logout, then drop the local session. */
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
