/**
 * Every backend route (routes/api.php), relative to `VITE_API_URL` (= /api/v1).
 * 🔒 = requires auth (auth:sanctum).
 */
export const endpoints = {
  /** Legacy phone/OTP auth from the backend template; rebuilt in step 3 (email + Google). */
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
    socialLinks: '/static/social-links',
    faqs: '/static/faqs',
    contactUs: '/static/contact-us',
  },
  shared: {
    cities: '/shared/cities',
  },
  settings: {
    updateLanguage: '/settings/update-language', // 🔒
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
