/**
 * Request bodies, one per backend Form Request (app/Domain/{Web,Core}/** /Http/Requests).
 */
import type { CommentReportReason, LangValue } from './enums'

/* --------------------------- Web: auth ---------------------------- */

/** POST /web/auth/register */
export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
  /** Category ids the reader follows */
  interests?: number[]
}

/** POST /web/auth/login */
export interface LoginPayload {
  email: string
  password: string
}

/** POST /web/auth/forgot-password */
export interface ForgotPasswordPayload {
  email: string
}

/** POST /web/auth/reset-password — token and email come from the emailed link */
export interface ResetPasswordPayload {
  token: string
  email: string
  password: string
  password_confirmation: string
}

/** The emailed verification link's query (/verify-email?id&hash&expires&signature) */
export interface VerifyEmailParams {
  id: string
  hash: string
  expires: string
  signature: string
}

/* -------------------------- Web: account --------------------------- */

/** POST /web/account/profile — multipart when an avatar is attached */
export interface UpdateProfilePayload {
  name?: string
  lang?: LangValue
  avatar?: File | null
  remove_avatar?: boolean
}

/** PUT /web/account/interests */
export interface UpdateInterestsPayload {
  interests: number[]
}

/** DELETE /web/account — the password for password accounts, the email for Google-only ones */
export interface DeleteAccountPayload {
  password?: string
  confirm_email?: string
}

/* ----------------------------- Static ----------------------------- */

/** StoreContactUsRequest */
export interface ContactUsPayload {
  name: string
  message: string
  email?: string | null
  phone?: string | null
  subject?: string | null
}

/* --------------------------- Web: content -------------------------- */

/** GET /web/articles query params */
export interface ArticlesQuery {
  page?: number
  per_page?: number
  /** Category slug */
  category?: string
  /** Language the articles are written in */
  lang?: LangValue
  /** Matches title and excerpt */
  search?: string
  /** latest (default) or popular: most liked, then most commented */
  sort?: ArticleSort
}

export type ArticleSort = 'latest' | 'popular'

/** POST /web/newsletter/subscribe */
export interface SubscribeNewsletterPayload {
  email: string
}

/* -------------------------- Web: comments -------------------------- */

/** POST /web/articles/{slug}/comments (parent_id for a reply) and PATCH /web/comments/{id} */
export interface CommentPayload {
  body: string
  parent_id?: number | null
}

/** POST /web/comments/{id}/report */
export interface ReportCommentPayload {
  reason: CommentReportReason
  note?: string
}
