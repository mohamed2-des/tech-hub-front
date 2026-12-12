import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted type: Alexandria (UI + titles) + Noto Naskh Arabic (serif reading text), Arabic + Latin subsets
import '@fontsource/alexandria/arabic-400.css'
import '@fontsource/alexandria/arabic-500.css'
import '@fontsource/alexandria/arabic-700.css'
import '@fontsource/alexandria/latin-400.css'
import '@fontsource/alexandria/latin-500.css'
import '@fontsource/alexandria/latin-700.css'
// Readex Pro: the wordmark only
import '@fontsource/noto-naskh-arabic/arabic-400.css'
import '@fontsource/noto-naskh-arabic/arabic-700.css'
import '@fontsource/noto-naskh-arabic/latin-400.css'
import '@fontsource/noto-naskh-arabic/latin-700.css'
import './index.css'
import App from './App.tsx'
import { applyLocale, getLocale } from '@/lib/locale'
import { registerSW } from 'virtual:pwa-register'

// Sets <html lang/dir> before the first render
applyLocale(getLocale())

// Service worker (production build only): offline app shell; new versions activate on their own
registerSW({ immediate: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
