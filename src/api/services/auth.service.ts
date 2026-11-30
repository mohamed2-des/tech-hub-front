import { env } from '@/lib/env'
import type {
  AuthSession,
  EmptyData,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  User,
  VerifyEmailParams,
} from '@/types'
import { get, post } from '../client'
import { endpoints } from '../endpoints'

const e = endpoints.web.auth

/**
 * Reader auth (app/Domain/Web/Auth). Register, login and the Google exchange return an
 * AuthSession (user + Bearer token); AuthProvider stores it.
 */
export const authService = {
  register: (payload: RegisterPayload) => post<AuthSession>(e.register, { ...payload, email: payload.email.trim() }),
  login: (payload: LoginPayload) => post<AuthSession>(e.login, { ...payload, email: payload.email.trim() }),
  logout: () => post<EmptyData>(e.logout),
  me: () => get<User>(e.me),

  verifyEmail: ({ id, hash, expires, signature }: VerifyEmailParams) =>
    post<EmptyData>(e.verifyEmail(id, hash), undefined, { params: { expires, signature } }),
  resendVerification: () => post<EmptyData>(e.resendVerification),

  forgotPassword: (payload: ForgotPasswordPayload) => post<EmptyData>(e.forgotPassword, { email: payload.email.trim() }),
  resetPassword: (payload: ResetPasswordPayload) => post<EmptyData>(e.resetPassword, payload),

  /** Full URL for the "Continue with Google" navigation (the backend redirects to Google). */
  googleRedirectUrl: () => `${env.apiUrl}${e.googleRedirect}`,
  googleExchange: (code: string) => post<AuthSession>(e.googleExchange, { code }),
}
