/**
 * Response shapes, one per backend API Resource (app/Domain/Core/** /Http/Resources).
 */
import type { LabeledValue } from './api'
import type { ArticleSource, LangValue, PaymentMethod, RoleType } from './enums'

/* ----------------------------- Articles --------------------------- */

/** Web ArticleCategoryResource */
export interface ArticleCategory {
  id: number
  slug: string
  name: string
}

/** Web ArticleResource (list shape, no body) */
export interface Article {
  id: number
  slug: string
  title: string
  excerpt: string
  category: ArticleCategory | null
  /** manual (team) or rss (imported) */
  source: LabeledValue<ArticleSource>
  /** Original publisher name, for RSS items */
  source_name: string | null
  /** Link to the original article, for RSS items */
  source_url: string | null
  cover: string | null
  reading_minutes: number | null
  is_featured: boolean
  /** Language the article is written in (RSS items are usually English) */
  lang: LangValue
  published_at: string
}

/** Web ArticleDetailsResource */
export interface ArticleDetails extends Article {
  /** Full HTML/text body; null for RSS items (summary + link only) */
  body: string | null
}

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
