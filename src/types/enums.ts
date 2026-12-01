/**
 * Mirrors of backend enums (app/Enums). Plain `as const` objects instead of TS `enum`
 * because the project compiles with `erasableSyntaxOnly`.
 */

/** App\Enums\Shared\LangEnum — `users.lang`, `articles.lang` */
export const LangValue = {
  AR: 1,
  EN: 2,
} as const
export type LangValue = (typeof LangValue)[keyof typeof LangValue]

/** App\Enums\Article\ArticleSourceEnum — where an article came from */
export const ArticleSource = {
  MANUAL: 1,
  RSS: 2,
} as const
export type ArticleSource = (typeof ArticleSource)[keyof typeof ArticleSource]

/** App\Enums\Comment\CommentReportReasonEnum — why a reader reports a comment */
export const CommentReportReason = {
  SPAM: 1,
  ABUSE: 2,
  INAPPROPRIATE: 3,
  MISLEADING: 4,
  OTHER: 5,
} as const
export type CommentReportReason = (typeof CommentReportReason)[keyof typeof CommentReportReason]
