import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { authService } from '@/api/services/auth.service'
import { useAuth } from '@/features/auth/AuthContext'
import type {
  CheckPhonePayload,
  LoginPayload,
  RegisterPayload,
  TechnicalRegisterPayload,
  UpdateLocationPayload,
  UpdateProfilePayload,
} from '@/types'

export const useCheckPhone = () =>
  useMutation({ mutationFn: (payload: CheckPhonePayload) => authService.checkPhone(payload) })

/** On success the token + user are stored automatically. */
export function useLogin() {
  const { setSession } = useAuth()
  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (res) => setSession(res.data),
  })
}

/** Register sends an OTP; follow up with `useLogin`. */
export const useRegister = () =>
  useMutation({ mutationFn: (payload: RegisterPayload) => authService.register(payload) })

export const useTechnicalRegister = () =>
  useMutation({
    mutationFn: (payload: TechnicalRegisterPayload) => authService.technicalRegister(payload),
  })

export function useLogout() {
  const { logout } = useAuth()
  return useMutation({ mutationFn: logout })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => authService.updateProfile(payload),
    onSuccess: (res) => queryClient.setQueryData(queryKeys.auth.profile, res.data),
  })
}

export function useUpdateLocation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateLocationPayload) => authService.updateLocation(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile }),
  })
}

export const useCanDeleteAccount = (enabled = true) =>
  useQuery({
    queryKey: queryKeys.auth.canDeleteAccount,
    queryFn: async () => (await authService.checkDeleteAccount()).data.can_delete,
    enabled,
  })

export function useDeleteAccount() {
  const { clearSession } = useAuth()
  return useMutation({
    mutationFn: () => authService.deleteAccount(),
    onSuccess: clearSession,
  })
}
