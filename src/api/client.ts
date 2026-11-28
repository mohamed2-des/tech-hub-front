import axios, { type AxiosRequestConfig } from 'axios'
import { env } from '@/lib/env'
import { getLocale } from '@/lib/locale'
import { tokenStorage } from '@/lib/storage'
import type { ApiResponse, Paginated } from '@/types/api'
import { ApiError, toApiError } from './errors'

/** Fired when the backend answers 401 for an authenticated request. AuthProvider listens to it. */
export const UNAUTHORIZED_EVENT = 'api:unauthorized'

/**
 * Shared axios instance for every request to the backend.
 * - Sanctum personal access token → `Authorization: Bearer <token>`
 * - UI locale → `Accept-Language` (backend SetApiLocale middleware)
 * - Every failure is rejected as an `ApiError`
 */
export const api = axios.create({
  baseURL: env.apiUrl,
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token) config.headers.Authorization = `Bearer ${token}`
  config.headers['Accept-Language'] = getLocale()
  return config
})

api.interceptors.response.use(
  (response) => {
    // Defensive: the envelope says failure even though HTTP said 2xx
    const body = response.data as ApiResponse<unknown> | undefined
    if (body && typeof body === 'object' && body.status === false) {
      return Promise.reject(new ApiError(body.message, response.status, body.data))
    }
    return response
  },
  (error) => {
    const apiError = toApiError(error)
    if (apiError.isUnauthorized && tokenStorage.get()) {
      tokenStorage.clear()
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }
    return Promise.reject(apiError)
  },
)

/* ------------------------------------------------------------------ */
/* Typed helpers: return the full envelope { status, message, data }  */
/* ------------------------------------------------------------------ */

export async function get<T>(url: string, config?: AxiosRequestConfig) {
  const { data } = await api.get<ApiResponse<T>>(url, config)
  return data
}

export async function post<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) {
  const { data } = await api.post<ApiResponse<T>>(url, body, config)
  return data
}

export async function put<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) {
  const { data } = await api.put<ApiResponse<T>>(url, body, config)
  return data
}

export async function patch<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) {
  const { data } = await api.patch<ApiResponse<T>>(url, body, config)
  return data
}

export async function del<T>(url: string, config?: AxiosRequestConfig) {
  const { data } = await api.delete<ApiResponse<T>>(url, config)
  return data
}

/** GET a paginated list and return `{ items, pagination, message }`. */
export async function getPaginated<T>(url: string, config?: AxiosRequestConfig): Promise<Paginated<T>> {
  const res = await get<T[]>(url, config)
  return { items: res.data, pagination: res.pagination ?? null, message: res.message }
}
