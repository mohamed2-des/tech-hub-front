/**
 * Mirrors of backend enums (app/Enums). Plain `as const` objects instead of TS `enum`
 * because the project compiles with `erasableSyntaxOnly`.
 */

/** App\Enums\User\RoleEnum — `users.type` */
export const RoleType = {
  ADMIN: 0,
  CLIENT: 1,
  PROVIDER: 2,
} as const
export type RoleType = (typeof RoleType)[keyof typeof RoleType]

/** App\Enums\Shared\LangEnum — `users.lang` */
export const LangValue = {
  AR: 1,
  EN: 2,
} as const
export type LangValue = (typeof LangValue)[keyof typeof LangValue]

/** App\Enums\User\GenderEnum */
export const Gender = {
  UNKNOWN: 0,
  MALE: 1,
  FEMALE: 2,
} as const
export type Gender = (typeof Gender)[keyof typeof Gender]

/** App\Enums\Shared\StatusEnum — order / reservation status */
export const OrderStatus = {
  WAIT_FOR_PAYMENT: 0,
  PENDING: 1,
  ON_THE_WAY: 2,
  RECEIVING: 3,
  IN_DELIVERY: 4,
  DELIVERED: 5,
  COMPLETED: 6,
  CANCELLED: 7,
  EXPIRED: 8,
} as const
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

/** App\Enums\Purchase\PaymentMethodEnum */
export const PaymentMethod = {
  PAY_WHEN_ARRIVE: 1,
  WALLET: 2,
  APPLE_PAY: 3,
  MASTER_CARD: 4,
} as const
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod]

/** App\Enums\Purchase\PurchaseEnum */
export const PurchaseStatus = {
  PENDING: 0,
  SUCCESS: 1,
  FAILED: 2,
  REFUNDED: 3,
} as const
export type PurchaseStatus = (typeof PurchaseStatus)[keyof typeof PurchaseStatus]

/** `filter` query param of GET /wallet/history (WalletService::getStartDateByFilter) */
export const WalletFilter = {
  ALL: 0,
  DAY: 1,
  WEEK: 2,
  MONTH: 3,
} as const
export type WalletFilter = (typeof WalletFilter)[keyof typeof WalletFilter]

/** `type` field of POST /user/rate-user (StoreRatingRequest) */
export const RatingTarget = {
  ORDER: 1,
  RESERVATION: 2,
} as const
export type RatingTarget = (typeof RatingTarget)[keyof typeof RatingTarget]

/** App\Enums\Article\ArticleSourceEnum — where an article came from */
export const ArticleSource = {
  MANUAL: 1,
  RSS: 2,
} as const
export type ArticleSource = (typeof ArticleSource)[keyof typeof ArticleSource]

/** App\Enums\SystemNotification\NotificationEnum — `type` of a notification */
export const NotificationType = {
  NEW_RESERVATION: 1,
  NEW_ORDER: 2,
  STATUS_CHANGED: 3,
  NEW_MESSAGE: 4,
  RESERVATION_AUTO_CANCELLED: 5,
  RESERVATION_ACCEPTED: 6,
  RESERVATION_PAYMENT_TIMEOUT: 7,
  RESERVATION_REJECTED: 8,
  RESERVATION_CANCELLED: 9,
  RESERVATION_PAID: 10,
  NEW_INTERNAL_RESERVATION: 11,
  NEW_EXTERNAL_RESERVATION: 12,
  RESERVATION_CONFIRM_START: 13,
  RESERVATION_ON_THE_WAY: 14,
  RESERVATION_STARTED: 15,
  RESERVATION_AUTO_EXTENDED: 16,
  RESERVATION_DELIVERED: 17,
  RESERVATION_AUTO_COMPLETED: 18,
  RESERVATION_EXTENSION_PAYMENT_TIMEOUT: 19,
  DELIVERY_CONFIRMED: 20,
  RESERVATION_AUTO_EXTENDED_PROVIDER: 21,
  RESERVATION_AUTO_COMPLETED_PROVIDER: 22,
  EXTENSION_REQUESTED: 23,
  EXTENSION_PAID: 24,
  EXTENSION_ACCEPTED: 25,
  EXTENSION_REJECTED: 26,
  RESERVATION_AUTO_CANCELLED_PROVIDER: 27,
  NEW_COUPON: 28,
} as const
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType]
