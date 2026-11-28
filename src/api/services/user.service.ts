import { toFormData } from '@/lib/formData'
import type {
  ChatMessage,
  CouponPayload,
  EmptyData,
  PageParams,
  Pagination,
  RateUserPayload,
  SendMessagePayload,
  UserRatings,
} from '@/types'
import { get, getPaginated, post } from '../client'
import { endpoints } from '../endpoints'

/** 🔒 Ratings */
export const ratingService = {
  rateUser: (payload: RateUserPayload) => post<EmptyData>(endpoints.user.rateUser, payload),

  /** Ratings received by the current user (paginated). */
  myRatings: async (params?: PageParams) => {
    const res = await get<UserRatings>(endpoints.user.ratings, { params })
    return { ...res.data, pagination: (res.pagination ?? null) as Pagination | null }
  },
}

/** 🔒 Coupons (applied to an order) */
export const couponService = {
  apply: (payload: CouponPayload) => post<unknown>(endpoints.user.applyCoupon, payload),
  remove: (payload: CouponPayload) => post<unknown>(endpoints.user.removeCoupon, payload),
}

/** 🔒 Chat messages */
export const chatService = {
  /** Paginated messages of one chat. */
  getMessages: (chatId: number, params?: PageParams) =>
    getPaginated<ChatMessage>(endpoints.messages.byChat(chatId), { params }),

  /** Multipart when a `file` is attached. */
  send: (payload: SendMessagePayload) =>
    post<ChatMessage>(endpoints.messages.send, payload.file ? toFormData(payload) : payload),
}
