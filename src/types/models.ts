/**
 * Response shapes, one per backend API Resource (app/Domain/Core/** /Http/Resources).
 */
import type { LabeledValue } from './api'
import type { ArticleSource, LangValue, RoleType } from './enums'

/* ----------------------------- Articles --------------------------- */

/** Web ArticleCategoryResource */
export interface ArticleCategory {
  id: number
  slug: string
  name: string
}

/** Web ArticleResource (list shape, no body) */
export interface Article {
  id: number
  slug: string
  title: string
  excerpt: string
  category: ArticleCategory | null
  /** manual (team) or rss (imported) */
  source: LabeledValue<ArticleSource>
  /** Original publisher name, for RSS items */
  source_name: string | null
  /** Link to the original article, for RSS items */
  source_url: string | null
  cover: string | null
  reading_minutes: number | null
  is_featured: boolean
  /** Language the article is written in (RSS items are usually English) */
  lang: LangValue
  published_at: string
}

/** Web ArticleDetailsResource */
export interface ArticleDetails extends Article {
  /** Full HTML/text body; null for RSS items (summary + link only) */
  body: string | null
}

/* ----------------------------- Shared ----------------------------- */

/** CityResource */
export interface City {
  id: number
  name: string
}

/** GET /static/social-links (MediaSettings): profile URL per network, empty when unset */
export type SocialLinks = Record<string, string>

/** privacy / terms / about-us */
export interface StaticContent {
  content: string
}

/** FaqResource */
export interface Faq {
  id: number
  question: string
  answer: string
  order: number
}

/* ------------------------------ User ------------------------------ */

/** UserResource */
export interface User {
  id: number
  name: string
  city: City | null
  email: string | null
  phone: string
  image: string | null
  is_notify: 0 | 1 | boolean
  lang: LangValue | null
}

/**
 * LoginResource — returned by login, register, profile and update-profile.
 * `user` is only filled for clients (type = 1); other types get `null`.
 * `token` is only present on login.
 */
export interface AuthPayload {
  user: User | null
  type: RoleType
  token: string | null
}

