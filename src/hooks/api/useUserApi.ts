import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { chatService, couponService, ratingService } from '@/api/services/user.service'
import type { CouponPayload, PageParams, RateUserPayload, SendMessagePayload } from '@/types'

/* ------------------------------ Rating ---------------------------- */

export const useMyRatings = (params?: PageParams) =>
  useQuery({
    queryKey: queryKeys.ratings.mine(params),
    queryFn: () => ratingService.myRatings(params),
    placeholderData: keepPreviousData,
  })

export function useRateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: RateUserPayload) => ratingService.rateUser(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.ratings.all }),
  })
}

/* ------------------------------ Coupon ---------------------------- */

export const useApplyCoupon = () =>
  useMutation({ mutationFn: (payload: CouponPayload) => couponService.apply(payload) })

export const useRemoveCoupon = () =>
  useMutation({ mutationFn: (payload: CouponPayload) => couponService.remove(payload) })

/* ------------------------------- Chat ----------------------------- */

export const useChatMessages = (chatId: number | null | undefined, params?: PageParams) =>
  useQuery({
    queryKey: [...queryKeys.chat.messages(chatId ?? 0), params ?? {}],
    queryFn: () => chatService.getMessages(chatId!, params),
    enabled: !!chatId,
    placeholderData: keepPreviousData,
  })

export function useSendMessage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: SendMessagePayload) => chatService.send(payload),
    onSuccess: (_res, payload) =>
      queryClient.invalidateQueries({ queryKey: queryKeys.chat.messages(payload.chat_id) }),
  })
}
