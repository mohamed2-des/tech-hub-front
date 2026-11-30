import type { ArticlesQuery } from '@/types'

/**
 * Central React Query keys. Hierarchical so a whole group can be invalidated,
 * e.g. `queryClient.invalidateQueries({ queryKey: queryKeys.articles.all })`.
 */
export const queryKeys = {
  auth: {
    profile: ['auth', 'profile'] as const,
    canDeleteAccount: ['auth', 'can-delete-account'] as const,
  },
  shared: {
    cities: ['shared', 'cities'] as const,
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
    featured: ['articles', 'featured'] as const,
    detail: (slug: string) => ['articles', 'detail', slug] as const,
    categories: ['articles', 'categories'] as const,
  },
} as const
