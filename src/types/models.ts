/**
 * Response shapes, one per backend API Resource (app/Domain/Core/** /Http/Resources).
 */
import type { LangValue, PaymentMethod, RoleType } from './enums'

/* ----------------------------- Shared ----------------------------- */

/** CityResource */
export interface City {
  id: number
  name: string
}

/**
 * GET /shared/categories and /shared/{id}/sub-categories.
 * ⚠️ The backend controller methods don't exist yet, so this shape is provisional.
 */
export interface Category {
  id: number
  name: string
  image?: string | null
}

/** CancelReasonResource */
export interface CancelReason {
  id: number
  name: string
}

/** SharedService::getPaymentMethods */
export interface PaymentMethodOption {
  id: PaymentMethod
  name: string
  image: string
}

/** privacy / terms / about-us */
export interface StaticContent {
  content: string
}

/** FaqResource */
export interface Faq {
  id: number
  question: string
  answer: string
  order: number
}

/* ------------------------------ User ------------------------------ */

/** UserResource */
export interface User {
  id: number
  name: string
  city: City | null
  email: string | null
  phone: string
  image: string | null
  is_notify: 0 | 1 | boolean
  lang: LangValue | null
}

/**
 * LoginResource — returned by login, register, profile and update-profile.
 * `user` is only filled for clients (type = 1); other types get `null`.
 * `token` is only present on login.
 */
export interface AuthPayload {
  user: User | null
  type: RoleType
  token: string | null
}

/* -------------------------- Notifications ------------------------- */

/** NotificationResource */
export interface AppNotification {
  id: string
  title: string
  body: string
  type: number | null
  read_at: string | null
  is_read: boolean
  created_at: string
}

/* ------------------------------ Wallet ---------------------------- */

/** TransactionResource */
export interface WalletTransaction {
  id: number
  type: 'deposit' | 'withdraw'
  amount: number
  /** Already formatted by the backend: "hh:mm A - dd/mm/YYYY" */
  created_at: string
  description: string
}

/** GET /wallet/history */
export interface WalletHistory {
  balance: number
  transactions: WalletTransaction[]
}

/** POST /wallet/deposit */
export interface DepositResult {
  new_balance: number
}

/* -------------------------- Loyalty points ------------------------ */

export interface LoyaltyHistoryItem {
  points: number
  /** "#123" or "-" */
  source_number: string
  /** "Order" | "Reservation" | "-" */
  source_type: string
  /** "YYYY Mon DD" */
  created_at: string
}

/** GET /loyalty-points */
export interface LoyaltyPointsData {
  balance: number
  history: LoyaltyHistoryItem[]
}

/* ------------------------------ Rating ---------------------------- */

/** RatingResource */
export interface Rating {
  id: number
  user_id: number
  user?: User
  rating: number
  comment: string | null
  /** Human diff, e.g. "2 days ago" */
  created_at: string
}

/** GET /user/ratings */
export interface UserRatings {
  user: User
  ratings_count: number
  ratings: Rating[]
  /** Keys: one | two | three | four | five */
  rating_stats: Record<string, number>
}

/* ------------------------------- Chat ----------------------------- */

/** ChatResource (a single message) */
export interface ChatMessage {
  id: number
  message: string | null
  sender_id: number
  created_at: string
  /** File/image URL, or "" when there is none */
  image: string
  is_provider: 0 | 1
}
