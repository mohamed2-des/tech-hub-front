import { keepPreviousData, useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { articlesService, newsletterService } from '@/api/services/web.service'
import type { Article, ArticlesQuery, Paginated, SubscribeNewsletterPayload } from '@/types'

export const useArticles = (params?: ArticlesQuery) =>
  useQuery({
    queryKey: queryKeys.articles.list(params),
    queryFn: () => articlesService.list(params),
    placeholderData: keepPreviousData,
  })

/**
 * A "load more" feed: each fetchNextPage() appends the next page.
 * Pass `enabled: false` to wait (e.g. until a search term is long enough).
 */
export const useInfiniteArticles = (params: Omit<ArticlesQuery, 'page'> = {}, enabled = true) =>
  useInfiniteQuery({
    queryKey: queryKeys.articles.infinite(params),
    queryFn: ({ pageParam }) => articlesService.list({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    enabled,
  })

/** 🔒 The "For you" feed, with the same "load more" paging. */
export const useInfiniteForYou = (params: Omit<ArticlesQuery, 'page' | 'category' | 'search'> = {}, enabled = true) =>
  useInfiniteQuery({
    queryKey: queryKeys.articles.forYou(params),
    queryFn: ({ pageParam }) => articlesService.forYou({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    enabled,
  })

function nextPage(last: Paginated<Article>) {
  const p = last.pagination
  return p && p.current_page < p.last_page ? p.current_page + 1 : undefined
}

export const useFeaturedArticles = () =>
  useQuery({
    queryKey: queryKeys.articles.featured,
    queryFn: async () => (await articlesService.featured()).data,
  })

export const useArticle = (slug: string | undefined) =>
  useQuery({
    queryKey: queryKeys.articles.detail(slug ?? ''),
    queryFn: async () => (await articlesService.show(slug!)).data,
    enabled: !!slug,
  })

export const useArticleCategories = () =>
  useQuery({
    queryKey: queryKeys.articles.categories,
    queryFn: async () => (await articlesService.categories()).data,
    staleTime: 60 * 60_000,
  })

export const useSubscribeNewsletter = () =>
  useMutation({
    mutationFn: (payload: SubscribeNewsletterPayload) => newsletterService.subscribe(payload),
  })
