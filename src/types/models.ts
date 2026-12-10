/**
 * Response shapes, one per backend API Resource (app/Domain/Core/** /Http/Resources).
 */
import type { LabeledValue } from './api'
import type { ArticleSource, LangValue } from './enums'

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
  /** Hidden in the UI while 0 */
  likes_count: number
  /** Comments + replies, deleted ones excluded */
  comments_count: number
  /** The signed-in reader's own state (lists send it when a token is present); null for guests */
  viewer: ArticleViewerState | null
}

/** Web ArticleDetailsResource */
export interface ArticleDetails extends Article {
  /** Markdown body; null for RSS items (summary + link only) */
  body: string | null
}

export interface ArticleViewerState {
  liked: boolean
  bookmarked: boolean
}

/** POST/DELETE /web/articles/{slug}/like */
export interface LikeState {
  liked: boolean
  likes_count: number
}

/** POST/DELETE /web/articles/{slug}/bookmark */
export interface BookmarkState {
  bookmarked: boolean
}

/* ----------------------------- Comments --------------------------- */

/** Web CommentResource. A deleted comment kept for its replies has no body and no author. */
export interface Comment {
  id: number
  parent_id: number | null
  body: string | null
  is_deleted: boolean
  /** name/avatar are null for a reader who deleted their account */
  author: { id: number | null; name: string | null; avatar: string | null } | null
  edited: boolean
  created_at: string
  /** What the signed-in viewer may do */
  can: { edit: boolean; delete: boolean; report: boolean }
  /** Top-level comments only */
  replies_count?: number
  replies?: Comment[]
}

/* ----------------------------- Shared ----------------------------- */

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

/* ------------------------------ Reader ---------------------------- */

/** Web Auth UserResource — the signed-in reader */
export interface User {
  id: number
  /** null only for deleted readers */
  name: string | null
  email: string
  email_verified: boolean
  /** Uploaded picture (or the Google picture copied at sign-up); null = show the monogram */
  avatar: string | null
  lang: LangValue
  /** false for Google-only accounts (no password until they set one through "forgot password") */
  has_password: boolean
  interests: ArticleCategory[]
  created_at: string
}

/** AuthSessionResource — returned by register, login and the Google code exchange */
export interface AuthSession {
  user: User
  /** Sanctum Bearer token (30 days) */
  token: string
  /** True right after the account was created: send the reader to pick interests */
  is_new: boolean
}
