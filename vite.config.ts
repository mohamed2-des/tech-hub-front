import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type ProxyOptions } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Requests to /api are forwarded to the backend (avoids CORS issues); used by `dev` and `preview`
  const proxy: Record<string, ProxyOptions> | undefined = env.VITE_PROXY_TARGET
    ? {
        '/api': {
          target: env.VITE_PROXY_TARGET,
          changeOrigin: true,
        },
        // Shared article links (/s/{slug}): the API's Open Graph page for link previews
        '/s/': {
          target: env.VITE_PROXY_TARGET,
          changeOrigin: true,
        },
      }
    : undefined

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Installable PWA + offline app shell. The worker is handwritten (sw/sw.ts) and only runs in the build.
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'sw',
        filename: 'sw.ts',
        registerType: 'autoUpdate',
        injectRegister: false,
        includeManifestIcons: false,
        injectManifest: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        },
        manifest: {
          name: 'Tech Hub',
          short_name: 'Tech Hub',
          description: 'أخبار التقنية من مصادر موثوقة، في مكان واحد',
          lang: 'ar',
          dir: 'rtl',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          theme_color: '#f7f8fb',
          background_color: '#f7f8fb',
          icons: [
            { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
            { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
            { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
      proxy,
    },
    preview: {
      port: 4173,
      proxy,
    },
  }
})
