import type { ArticlesQuery, PageParams, WalletFilter } from '@/types'

/**
 * Central React Query keys. Hierarchical so a whole group can be invalidated,
 * e.g. `queryClient.invalidateQueries({ queryKey: queryKeys.wallet.all })`.
 */
export const queryKeys = {
  auth: {
    profile: ['auth', 'profile'] as const,
    canDeleteAccount: ['auth', 'can-delete-account'] as const,
  },
  shared: {
    cities: ['shared', 'cities'] as const,
    cancelReasons: ['shared', 'cancel-reasons'] as const,
    paymentMethods: ['shared', 'payment-methods'] as const,
    categories: ['shared', 'categories'] as const,
    subCategories: (categoryId: number) => ['shared', 'categories', categoryId, 'sub'] as const,
  },
  static: {
    privacy: ['static', 'privacy'] as const,
    terms: ['static', 'terms'] as const,
    aboutUs: ['static', 'about-us'] as const,
    faqs: ['static', 'faqs'] as const,
  },
  notifications: {
    all: ['notifications'] as const,
  },
  wallet: {
    all: ['wallet'] as const,
    history: (filter?: WalletFilter) => ['wallet', 'history', filter ?? 'default'] as const,
  },
  loyalty: {
    all: ['loyalty-points'] as const,
  },
  ratings: {
    all: ['ratings'] as const,
    mine: (params?: PageParams) => ['ratings', 'mine', params ?? {}] as const,
  },
  chat: {
    all: ['chat'] as const,
    messages: (chatId: number) => ['chat', chatId, 'messages'] as const,
  },
  articles: {
    all: ['articles'] as const,
    list: (params?: ArticlesQuery) => ['articles', 'list', params ?? {}] as const,
    featured: ['articles', 'featured'] as const,
    detail: (slug: string) => ['articles', 'detail', slug] as const,
    categories: ['articles', 'categories'] as const,
  },
} as const
