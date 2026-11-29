/**
 * Request bodies, one per backend Form Request (app/Domain/Core/** /Http/Requests).
 */
import type { LangValue, RatingTarget } from './enums'

/* ------------------------------ Auth ------------------------------ */

export interface CheckPhonePayload {
  phone: string
}

/** LoginRequest */
export interface LoginPayload {
  phone: string
  otp: number
  fcm_token?: string | null
}

/** RegisterRequest */
export interface RegisterPayload {
  name: string
  phone: string
  city_id: number
  email?: string | null
  lat?: string | null
  long?: string | null
  location?: string | null
  fcm_token?: string | null
}

/** Working hours for one day (TechnicalRegisterRequest). Times are "HH:mm". */
export interface DaySchedule {
  from: string
  to: string
  is_active: 0 | 1
}

export type WeekDay = 'saturday' | 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday'

/** TechnicalRegisterRequest — sent as multipart/form-data */
export type TechnicalRegisterPayload = {
  name: string
  phone: string
  city_id: number
  category_id: number
  email?: string | null
  lat?: string | null
  long?: string | null
  location?: string | null
  experience?: number | null
  bio?: string | null
  fcm_token?: string | null
  sub_categories?: number[]
  image?: File | null
  /** Backend validates this key with a capital "W" */
  Work_permit_photo?: File | null
  identity_photo?: File | null
  works_photos?: File[]
} & Partial<Record<WeekDay, DaySchedule>>

/** UpdateProfileRequest — sent as multipart/form-data */
export interface UpdateProfilePayload {
  name?: string
  phone?: string
  email?: string | null
  city_id?: number
  image?: File | null
  /** Only accepted for technical users */
  works_photos?: File[]
}

/** UpdateLocationRequest */
export interface UpdateLocationPayload {
  lat: number
  long: number
  location: string
}

/* ----------------------------- Static ----------------------------- */

/** StoreContactUsRequest */
export interface ContactUsPayload {
  name: string
  message: string
  email?: string | null
  phone?: string | null
  subject?: string | null
}

/* ---------------------------- Settings ---------------------------- */

export interface UpdateLanguagePayload {
  language: LangValue
}

/* ----------------------------- Wallet ----------------------------- */

export interface DepositPayload {
  amount: number
}

/* ----------------------------- Rating ----------------------------- */

/** StoreRatingRequest */
export interface RateUserPayload {
  rated_user_id: number
  type: RatingTarget
  /** Order id when type = 1, reservation id when type = 2 */
  rateable_id: number
  rating: 1 | 2 | 3 | 4 | 5
  comment?: string | null
}

/* ----------------------------- Coupon ----------------------------- */

/** ApplyCouponRequest (used by both apply and remove) */
export interface CouponPayload {
  code: string
  order_id: number
}

/* --------------------------- Web: content -------------------------- */

/** GET /web/articles query params */
export interface ArticlesQuery {
  page?: number
  /** Category slug */
  category?: string
  search?: string
}

/** POST /web/newsletter/subscribe */
export interface SubscribeNewsletterPayload {
  email: string
}

/* ------------------------------ Chat ------------------------------ */

/** StoreChatRequest — `message` is required unless a `file` is attached */
export interface SendMessagePayload {
  chat_id: number
  message?: string | null
  file?: File | null
}
