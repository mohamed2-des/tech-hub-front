const TOKEN_KEY = 'tech_hub.token'
const LOCALE_KEY = 'tech_hub.locale'
const PROFILE_KEY = 'tech_hub.profile'

export const tokenStorage = {
  get: (): string | null => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export const localeStorage = {
  get: (): string | null => localStorage.getItem(LOCALE_KEY),
  set: (locale: string) => localStorage.setItem(LOCALE_KEY, locale),
}

/**
 * The last loaded reader profile, so a signed-in reader still counts as signed in when the
 * app opens offline (/auth/me cannot answer). Cleared with the session.
 */
export const profileStorage = {
  get: <T>(): T | null => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY)
      return raw ? (JSON.parse(raw) as T) : null
    } catch {
      return null
    }
  },
  set: (profile: unknown) => localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)),
  clear: () => localStorage.removeItem(PROFILE_KEY),
}
