import type {
  Article,
  ArticleCategory,
  ArticleDetails,
  ArticlesQuery,
  EmptyData,
  SubscribeNewsletterPayload,
} from '@/types'
import { get, getPaginated, post } from '../client'
import { endpoints } from '../endpoints'

const e = endpoints.web

/** Public content of the web frontend (app/Domain/Web). */
export const articlesService = {
  list: (params?: ArticlesQuery) => getPaginated<Article>(e.articles, { params }),
  /** 🔒 Articles from the reader's followed categories (only `lang`, `page`, `per_page` apply). */
  forYou: (params?: ArticlesQuery) => getPaginated<Article>(e.forYouArticles, { params }),
  featured: () => get<Article[]>(e.featuredArticles),
  show: (slug: string) => get<ArticleDetails>(e.article(slug)),
  categories: () => get<ArticleCategory[]>(e.articleCategories),
}

export const newsletterService = {
  subscribe: (payload: SubscribeNewsletterPayload) =>
    post<EmptyData>(e.subscribeNewsletter, { email: payload.email.trim() }),
}
