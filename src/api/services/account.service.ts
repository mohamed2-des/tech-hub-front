import type {
  AppNotification,
  DepositPayload,
  DepositResult,
  EmptyData,
  LoyaltyPointsData,
  UpdateLanguagePayload,
  WalletFilter,
  WalletHistory,
} from '@/types'
import { get, post } from '../client'
import { endpoints } from '../endpoints'

/** 🔒 User settings */
export const settingsService = {
  /** Toggles `is_notify` on the server (no body). */
  toggleNotifications: () => post<EmptyData>(endpoints.settings.changeNotificationStatus),
  updateLanguage: (payload: UpdateLanguagePayload) =>
    post<EmptyData>(endpoints.settings.updateLanguage, { language: String(payload.language) }),
}

/** 🔒 Notifications */
export const notificationsService = {
  list: () => get<AppNotification[]>(endpoints.notifications.list),
  /** Marks ALL unread notifications as read. */
  markAllAsRead: () => post<EmptyData>(endpoints.notifications.markAsRead),
}

/** 🔒 Wallet */
export const walletService = {
  history: (filter?: WalletFilter) =>
    get<WalletHistory>(endpoints.wallet.history, { params: { filter } }),
  deposit: (payload: DepositPayload) => post<DepositResult>(endpoints.wallet.deposit, payload),
}

/** 🔒 Loyalty points */
export const loyaltyService = {
  get: () => get<LoyaltyPointsData>(endpoints.loyaltyPoints.index),
}
