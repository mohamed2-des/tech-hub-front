import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { articlesService, newsletterService } from '@/api/services/web.service'
import type { ArticlesQuery, SubscribeNewsletterPayload } from '@/types'

export const useArticles = (params?: ArticlesQuery) =>
  useQuery({
    queryKey: queryKeys.articles.list(params),
    queryFn: () => articlesService.list(params),
    placeholderData: keepPreviousData,
  })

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
