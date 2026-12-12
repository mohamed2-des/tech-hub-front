import { useSyncExternalStore } from 'react'
import { THEME_KEY, themeStorage } from './storage'

export type Theme = 'light' | 'dark'

const GROUND: Record<Theme, string> = { light: '#f7f8fb', dark: '#121418' }

const device = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

/** The reader's own choice, or the device's setting until they make one. */
function resolveTheme(): Theme {
  const stored = themeStorage.get()
  if (stored === 'light' || stored === 'dark') return stored
  return device.matches ? 'dark' : 'light'
}

/** What the page shows now; index.html sets it before the first paint. */
const currentTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function applyTheme(theme: Theme) {
  if (theme === 'dark') document.documentElement.dataset.theme = 'dark'
  else delete document.documentElement.dataset.theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', GROUND[theme])
  listeners.forEach((notify) => notify())
}

// Follow the device until the reader chooses, and follow a choice made in another tab
device.addEventListener('change', () => applyTheme(resolveTheme()))
window.addEventListener('storage', (event) => {
  if (event.key === THEME_KEY) applyTheme(resolveTheme())
})

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, currentTheme)

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    themeStorage.set(next)
    applyTheme(next)
  }

  return { theme, toggleTheme }
}
