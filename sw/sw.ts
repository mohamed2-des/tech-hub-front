/// <reference lib="webworker" />
/**
 * Tech Hub service worker (vite-plugin-pwa, injectManifest).
 *
 * - Precaches the app shell (HTML, JS, CSS, fonts) so the site opens offline.
 * - Navigations fall back to index.html, except API, share and storage URLs.
 * - API responses are never cached here: offline content comes only from the reader's
 *   saved-articles store (src/lib/offline), so the feed never shows stale data as live.
 * - Images go to the network; offline, a saved cover (put in SAVED_COVERS_CACHE by the app) is used.
 */
import { clientsClaim } from 'workbox-core'
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'
import { SAVED_COVERS_CACHE } from '../src/lib/offline/cacheNames'

declare const self: ServiceWorkerGlobalScope

// New versions take over at once (registerType: 'autoUpdate')
self.skipWaiting()
clientsClaim()

precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

registerRoute(
  new NavigationRoute(createHandlerBoundToURL('/index.html'), {
    denylist: [/^\/api\//, /^\/s\//, /^\/storage\//, /^\/admin/],
  }),
)

registerRoute(
  ({ request }) => request.destination === 'image',
  async ({ request }) => {
    try {
      return await fetch(request)
    } catch (error) {
      const saved = await caches.open(SAVED_COVERS_CACHE).then((cache) => cache.match(request.url))
      if (saved) return saved
      throw error
    }
  },
)
