import type { Article, BookmarkState, EmptyData, LikeState, PageParams } from '@/types'
import { del, getPaginated, post } from '../client'
import { endpoints } from '../endpoints'

const e = endpoints.web

/** 🔒 Likes, bookmarks and My Library (app/Domain/Web/Engagement). Liking and saving need a confirmed email. */
export const engagementService = {
  like: (slug: string) => post<LikeState, EmptyData>(e.like(slug)),
  unlike: (slug: string) => del<LikeState>(e.like(slug)),
  bookmark: (slug: string) => post<BookmarkState, EmptyData>(e.bookmark(slug)),
  unbookmark: (slug: string) => del<BookmarkState>(e.bookmark(slug)),
  library: (params?: PageParams) => getPaginated<Article>(e.library, { params }),
}
