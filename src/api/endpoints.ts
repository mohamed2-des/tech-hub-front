/**
 * Every backend route (routes/api.php), relative to `VITE_API_URL` (= /api/v1).
 * 🔒 = requires auth (auth:sanctum).
 */
export const endpoints = {
  static: {
    privacy: '/static/privacy',
    terms: '/static/terms',
    aboutUs: '/static/about-us',
    socialLinks: '/static/social-links',
    faqs: '/static/faqs',
    contactUs: '/static/contact-us',
  },
  /** Web frontend API (app/Domain/Web) */
  web: {
    articles: '/web/articles',
    featuredArticles: '/web/articles/featured',
    forYouArticles: '/web/articles/for-you', // 🔒 the reader's followed categories
    article: (slug: string) => `/web/articles/${slug}`,
    articleCategories: '/web/article-categories',
    like: (slug: string) => `/web/articles/${slug}/like`, // 🔒 verified — POST likes, DELETE unlikes
    bookmark: (slug: string) => `/web/articles/${slug}/bookmark`, // 🔒 verified — POST saves, DELETE removes
    library: '/web/library', // 🔒 the reader's saved articles
    comments: (slug: string) => `/web/articles/${slug}/comments`, // GET public, POST 🔒 verified
    comment: (id: number) => `/web/comments/${id}`, // 🔒 verified — PATCH / DELETE own comment
    reportComment: (id: number) => `/web/comments/${id}/report`, // 🔒 verified
    subscribeNewsletter: '/web/newsletter/subscribe',
    auth: {
      register: '/web/auth/register',
      login: '/web/auth/login',
      logout: '/web/auth/logout', // 🔒
      me: '/web/auth/me', // 🔒
      /** Signed link: `?expires&signature` are appended by the caller */
      verifyEmail: (id: string, hash: string) => `/web/auth/email/verify/${id}/${hash}`,
      resendVerification: '/web/auth/email/resend', // 🔒
      forgotPassword: '/web/auth/forgot-password',
      resetPassword: '/web/auth/reset-password',
      /** Opened as a full-page navigation, not through axios */
      googleRedirect: '/web/auth/google/redirect',
      googleExchange: '/web/auth/google/exchange',
    },
    account: {
      profile: '/web/account/profile', // 🔒 multipart
      interests: '/web/account/interests', // 🔒
      delete: '/web/account', // 🔒
    },
  },
} as const
