import type { ArticlesQuery } from '@/types'

/**
 * Central React Query keys. Hierarchical so a whole group can be invalidated,
 * e.g. `queryClient.invalidateQueries({ queryKey: queryKeys.articles.all })`.
 */
export const queryKeys = {
  auth: {
    /** The signed-in reader (GET /web/auth/me) */
    me: ['auth', 'me'] as const,
  },
  static: {
    privacy: ['static', 'privacy'] as const,
    terms: ['static', 'terms'] as const,
    aboutUs: ['static', 'about-us'] as const,
    socialLinks: ['static', 'social-links'] as const,
    faqs: ['static', 'faqs'] as const,
  },
  articles: {
    all: ['articles'] as const,
    list: (params?: ArticlesQuery) => ['articles', 'list', params ?? {}] as const,
    /** "Load more" feeds: pages are appended, so they live apart from single-page lists */
    infinite: (params?: Omit<ArticlesQuery, 'page'>) => ['articles', 'infinite', params ?? {}] as const,
    /** The signed-in reader's "For you" feed; invalidated when their interests change */
    forYou: (params?: Omit<ArticlesQuery, 'page'>) => ['articles', 'for-you', params ?? {}] as const,
    forYouAll: ['articles', 'for-you'] as const,
    featured: ['articles', 'featured'] as const,
    detail: (slug: string) => ['articles', 'detail', slug] as const,
    categories: ['articles', 'categories'] as const,
  },
  /** The reader's saved articles (My Library) */
  library: {
    all: ['library'] as const,
  },
  /** Saved copies on this device (IndexedDB, src/lib/offline), not the API */
  offline: {
    all: ['offline'] as const,
    library: ['offline', 'library'] as const,
    article: (slug: string) => ['offline', 'article', slug] as const,
  },
  comments: {
    all: ['comments'] as const,
    list: (slug: string) => ['comments', slug] as const,
  },
} as const
