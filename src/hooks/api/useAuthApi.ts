import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { authService } from '@/api/services/auth.service'
import { useAuth } from '@/features/auth/AuthContext'
import type { ForgotPasswordPayload, LoginPayload, RegisterPayload, ResetPasswordPayload, VerifyEmailParams } from '@/types'

/** On success the token + reader are stored and the reader's language applied. */
export function useLogin() {
  const { setSession } = useAuth()
  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (res) => setSession(res.data),
  })
}

/** Creates the account and signs the reader in; a confirmation email is on its way. */
export function useRegister() {
  const { setSession } = useAuth()
  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (res) => setSession(res.data),
  })
}

/** Trades the one-time code from the Google callback for a session. */
export function useGoogleExchange() {
  const { setSession } = useAuth()
  return useMutation({
    mutationFn: (code: string) => authService.googleExchange(code),
    onSuccess: (res) => setSession(res.data),
  })
}

export function useLogout() {
  const { logout } = useAuth()
  return useMutation({ mutationFn: logout })
}

/** Works signed in or not; a signed-in reader's profile is refreshed to show the confirmed state. */
export function useVerifyEmail() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: VerifyEmailParams) => authService.verifyEmail(params),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.auth.me }),
  })
}

export const useResendVerification = () => useMutation({ mutationFn: () => authService.resendVerification() })

export const useForgotPassword = () =>
  useMutation({ mutationFn: (payload: ForgotPasswordPayload) => authService.forgotPassword(payload) })

export const useResetPassword = () =>
  useMutation({ mutationFn: (payload: ResetPasswordPayload) => authService.resetPassword(payload) })
