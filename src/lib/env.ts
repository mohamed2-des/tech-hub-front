export const env = {
  /** Base URL of the versioned API, e.g. "/api/v1" (through the dev proxy) or a full URL. */
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
} as const
