/**
 * Envelope every backend endpoint returns (see backend `responseSuccess` / `responseError`).
 *
 * Success: { status: true,  message, data, pagination }
 * Error:   { status: false, message, data: {} }
 */
export interface ApiResponse<T> {
  status: boolean
  message: string
  data: T
  pagination?: Pagination | null
}

/** Shape produced by backend `responsePagination()`. */
export interface Pagination {
  current_page: number
  last_page: number
  total: number
  per_page: number
}

/** A list response together with its pagination block. */
export interface Paginated<T> {
  items: T[]
  pagination: Pagination | null
  message: string
}

/** Backend `ApiLabeledValue` — every enum/status field in a resource is `{ id, name }`. */
export interface LabeledValue<TId extends number | string = number> {
  id: TId
  name: string
  bg_color?: string
  f_color?: string
}

/** Laravel treats an empty object `{}` as "no data". */
export type EmptyData = Record<string, never>

/** Common query string params for paginated endpoints. */
export interface PageParams {
  page?: number
  /** Items per page (the API caps it at 50) */
  per_page?: number
}
