import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import {
  loyaltyService,
  notificationsService,
  settingsService,
  walletService,
} from '@/api/services/account.service'
import { applyLocale, langToLocale } from '@/lib/locale'
import type { DepositPayload, UpdateLanguagePayload, WalletFilter } from '@/types'

/* ---------------------------- Settings ---------------------------- */

export function useToggleNotifications() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => settingsService.toggleNotifications(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile }),
  })
}

/** Saves the language on the server and switches the UI locale. */
export function useUpdateLanguage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateLanguagePayload) => settingsService.updateLanguage(payload),
    onSuccess: (_res, payload) => {
      applyLocale(langToLocale(payload.language))
      // Every localized response is now stale
      queryClient.invalidateQueries()
    },
  })
}

/* -------------------------- Notifications ------------------------- */

export const useNotifications = (enabled = true) =>
  useQuery({
    queryKey: queryKeys.notifications.all,
    queryFn: async () => (await notificationsService.list()).data,
    enabled,
  })

export function useMarkNotificationsAsRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => notificationsService.markAllAsRead(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all }),
  })
}

/* ------------------------------ Wallet ---------------------------- */

export const useWalletHistory = (filter?: WalletFilter) =>
  useQuery({
    queryKey: queryKeys.wallet.history(filter),
    queryFn: async () => (await walletService.history(filter)).data,
  })

export function useDeposit() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: DepositPayload) => walletService.deposit(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.wallet.all }),
  })
}

/* -------------------------- Loyalty points ------------------------ */

export const useLoyaltyPoints = () =>
  useQuery({
    queryKey: queryKeys.loyalty.all,
    queryFn: async () => (await loyaltyService.get()).data,
  })
