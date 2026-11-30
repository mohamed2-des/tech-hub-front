/**
 * Mirrors of backend enums (app/Enums). Plain `as const` objects instead of TS `enum`
 * because the project compiles with `erasableSyntaxOnly`.
 */

/** App\Enums\User\RoleEnum — `users.type` */
export const RoleType = {
  ADMIN: 0,
  CLIENT: 1,
  PROVIDER: 2,
} as const
export type RoleType = (typeof RoleType)[keyof typeof RoleType]

/** App\Enums\Shared\LangEnum — `users.lang` */
export const LangValue = {
  AR: 1,
  EN: 2,
} as const
export type LangValue = (typeof LangValue)[keyof typeof LangValue]

/** App\Enums\User\GenderEnum */
export const Gender = {
  UNKNOWN: 0,
  MALE: 1,
  FEMALE: 2,
} as const
export type Gender = (typeof Gender)[keyof typeof Gender]

/** App\Enums\Article\ArticleSourceEnum — where an article came from */
export const ArticleSource = {
  MANUAL: 1,
  RSS: 2,
} as const
export type ArticleSource = (typeof ArticleSource)[keyof typeof ArticleSource]
