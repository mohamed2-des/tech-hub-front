import axios from 'axios'

/**
 * Normalized error for every failed request.
 *
 * Note: on validation failures (422) the backend returns ONLY the first error message
 * in `message` — there is no per-field `errors` object (see bootstrap/app.php).
 */
export class ApiError extends Error {
  readonly status: number
  readonly data: unknown

  constructor(message: string, status: number, data: unknown = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }

  get isUnauthorized() {
    return this.status === 401
  }

  get isForbidden() {
    return this.status === 403
  }

  get isNotFound() {
    return this.status === 404
  }

  get isValidation() {
    return this.status === 422
  }

  get isNetwork() {
    return this.status === 0
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return new ApiError('Network error, please check your connection.', 0)
    }
    const body = error.response.data as { message?: string; data?: unknown } | undefined
    return new ApiError(
      body?.message || error.message || 'Something went wrong.',
      error.response.status,
      body?.data ?? null,
    )
  }

  return new ApiError(error instanceof Error ? error.message : 'Something went wrong.', -1)
}

/** Convenience for UI: `getErrorMessage(mutation.error)` */
export function getErrorMessage(error: unknown): string {
  return toApiError(error).message
}
