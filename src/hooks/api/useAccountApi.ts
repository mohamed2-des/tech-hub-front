import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { accountService } from '@/api/services/account.service'
import { useAuth } from '@/features/auth/AuthContext'
import type { DeleteAccountPayload, UpdateInterestsPayload, UpdateProfilePayload } from '@/types'

/** Name, language and avatar; the returned reader replaces the cached profile. */
export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => accountService.updateProfile(payload),
    onSuccess: (res) => queryClient.setQueryData(queryKeys.auth.me, res.data),
  })
}

export function useUpdateInterests() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateInterestsPayload) => accountService.updateInterests(payload),
    onSuccess: (res) => {
      queryClient.setQueryData(queryKeys.auth.me, res.data)
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.forYouAll })
    },
  })
}

/** Deletes the account on the server, then signs out locally. */
export function useDeleteAccount() {
  const { clearSession } = useAuth()
  return useMutation({
    mutationFn: (payload: DeleteAccountPayload) => accountService.delete(payload),
    onSuccess: clearSession,
  })
}
