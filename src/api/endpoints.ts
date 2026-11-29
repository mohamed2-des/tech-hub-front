/**
 * Every backend route (routes/api.php), relative to `VITE_API_URL` (= /api/v1).
 * 🔒 = requires auth (auth:sanctum).
 */
export const endpoints = {
  auth: {
    checkPhone: '/auth/check-phone',
    login: '/auth/login',
    register: '/auth/register',
    technicalRegister: '/auth/technical-register',
    companyRegister: '/auth/company-register',
    profile: '/auth/profile', // 🔒
    updateProfile: '/auth/update-profile', // 🔒
    updateCompanyProfile: '/auth/update-company-profile', // 🔒
    updateLocation: '/auth/update-location', // 🔒
    logout: '/auth/logout', // 🔒
    deleteAccount: '/auth/delete-account', // 🔒
    checkDeleteAccount: '/auth/check-delete-account', // 🔒
  },
  static: {
    privacy: '/static/privacy',
    terms: '/static/terms',
    aboutUs: '/static/about-us',
    faqs: '/static/faqs',
    contactUs: '/static/contact-us',
  },
  shared: {
    categories: '/shared/categories',
    subCategories: (categoryId: number | string) => `/shared/${categoryId}/sub-categories`,
    cities: '/shared/cities',
    cancelReasons: '/shared/cancel-reasons',
    paymentMethods: '/shared/payment-methods',
  },
  settings: {
    changeNotificationStatus: '/settings/change-notification-status', // 🔒
    updateLanguage: '/settings/update-language', // 🔒
  },
  notifications: {
    list: '/notifications', // 🔒
    markAsRead: '/notifications/mark-as-read', // 🔒
  },
  wallet: {
    history: '/wallet/history', // 🔒
    deposit: '/wallet/deposit', // 🔒
  },
  loyaltyPoints: {
    index: '/loyalty-points', // 🔒
  },
  user: {
    rateUser: '/user/rate-user', // 🔒
    ratings: '/user/ratings', // 🔒
    applyCoupon: '/user/coupons/apply', // 🔒
    removeCoupon: '/user/coupons/remove', // 🔒
  },
  messages: {
    byChat: (chatId: number | string) => `/messages/chat/${chatId}`, // 🔒
    send: '/messages/send', // 🔒
  },
  /** Web frontend API (app/Domain/Web) — all public */
  web: {
    articles: '/web/articles',
    featuredArticles: '/web/articles/featured',
    article: (slug: string) => `/web/articles/${slug}`,
    articleCategories: '/web/article-categories',
    subscribeNewsletter: '/web/newsletter/subscribe',
  },
} as const
