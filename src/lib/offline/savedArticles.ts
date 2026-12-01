import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import { queryKeys } from '@/api/queryKeys'
import { engagementService } from '@/api/services/engagement.service'
import { articlesService } from '@/api/services/web.service'
import { queryClient } from '@/lib/queryClient'
import type { ArticleDetails } from '@/types'
import { SAVED_COVERS_CACHE } from './cacheNames'

/**
 * Offline copies of the reader's saved articles (My Library), kept on this device.
 *
 * Only what the reader explicitly saved is stored here; the service worker never caches API
 * responses. RSS items carry an excerpt and a source link (no full text), manual articles
 * their full Markdown body. Covers go to SAVED_COVERS_CACHE for the service worker to serve.
 */

/** The library's newest saves kept offline (also the API's per-page maximum) */
export const OFFLINE_LIMIT = 50
const DB_NAME = 'tech_hub_offline'
const FETCH_CONCURRENCY = 3
const SYNC_DELAY_MS = 1500

export interface SavedArticle {
  slug: string
  article: ArticleDetails
  /** Position in the library: 0 = most recently saved */
  rank: number
  /** When this copy was stored (ISO) */
  storedAt: string
}

interface OfflineDB extends DBSchema {
  articles: { key: string; value: SavedArticle }
  meta: { key: 'ownerId' | 'syncedAt'; value: number | string }
}

let dbPromise: Promise<IDBPDatabase<OfflineDB>> | null = null

function getDb() {
  dbPromise ??= openDB<OfflineDB>(DB_NAME, 1, {
    upgrade(db) {
      db.createObjectStore('articles', { keyPath: 'slug' })
      db.createObjectStore('meta')
    },
  })
  return dbPromise
}

/** Saved copies, most recently saved first. */
export async function getSavedArticles(): Promise<SavedArticle[]> {
  const all = await (await getDb()).getAll('articles')
  return all.sort((a, b) => a.rank - b.rank)
}

export async function getSavedArticle(slug: string): Promise<SavedArticle | null> {
  return (await (await getDb()).get('articles', slug)) ?? null
}

/** Wipe every saved copy and cover (sign-out, account deletion, another reader signing in). */
export async function clearSavedArticles(): Promise<void> {
  if (pendingTimer) window.clearTimeout(pendingTimer)
  pendingTimer = null
  pendingUserId = null
  await wipeStore()
  queryClient.removeQueries({ queryKey: queryKeys.offline.all })
}

async function wipeStore() {
  try {
    const db = await getDb()
    const tx = db.transaction(['articles', 'meta'], 'readwrite')
    await Promise.all([tx.objectStore('articles').clear(), tx.objectStore('meta').clear(), tx.done])
    if ('caches' in window) await caches.delete(SAVED_COVERS_CACHE)
  } catch {
    // Storage may be unavailable (private mode); nothing to clear then
  }
}

let pendingTimer: number | null = null
let pendingUserId: number | null = null
let running: Promise<void> | null = null

/**
 * Ask for a library sync shortly (debounced). Safe to call often: on app start, after a save or
 * unsave, when the connection returns. Failures are silent, since this is a background convenience.
 */
export function scheduleLibrarySync(userId: number) {
  pendingUserId = userId
  if (pendingTimer) window.clearTimeout(pendingTimer)
  pendingTimer = window.setTimeout(() => {
    pendingTimer = null
    const id = pendingUserId
    if (id === null || !navigator.onLine) return
    // One sync at a time: a request made during a run starts another once it ends
    const run = (running ?? Promise.resolve()).then(() => syncLibrary(id)).catch(() => undefined)
    running = run.finally(() => {
      if (running === run) running = null
    })
  }, SYNC_DELAY_MS)
}

async function syncLibrary(userId: number) {
  const db = await getDb()
  // Never show one reader's copies to another
  const owner = await db.get('meta', 'ownerId')
  if (owner !== undefined && owner !== userId) await wipeStore()

  const library = await engagementService.library({ page: 1, per_page: OFFLINE_LIMIT })
  if (pendingUserId !== userId) return // signed out (or switched) meanwhile
  const items = library.items.slice(0, OFFLINE_LIMIT)
  const wanted = new Set(items.map((a) => a.slug))
  const stored = new Map((await db.getAll('articles')).map((s) => [s.slug, s]))

  // Details (body + viewer) only for articles not yet on the device; known ones just get re-ranked
  const missing = items.filter((a) => !stored.has(a.slug))
  const fetched = new Map<string, ArticleDetails>()
  await eachLimited(missing, FETCH_CONCURRENCY, async (item) => {
    try {
      fetched.set(item.slug, (await articlesService.show(item.slug)).data)
    } catch {
      // Skip this one; the next sync tries again
    }
  })
  if (pendingUserId !== userId) return

  const now = new Date().toISOString()
  const removed = [...stored.values()].filter((s) => !wanted.has(s.slug))
  const tx = db.transaction(['articles', 'meta'], 'readwrite')
  const articles = tx.objectStore('articles')
  for (const s of removed) void articles.delete(s.slug)
  items.forEach((item, rank) => {
    const known = stored.get(item.slug)
    const article = fetched.get(item.slug) ?? known?.article
    if (article) void articles.put({ slug: item.slug, article, rank, storedAt: known?.storedAt ?? now })
  })
  void tx.objectStore('meta').put(userId, 'ownerId')
  void tx.objectStore('meta').put(now, 'syncedAt')
  await tx.done

  await syncCovers(
    [...fetched.values()].map((a) => a.cover),
    removed.map((s) => s.article.cover),
  )
  queryClient.invalidateQueries({ queryKey: queryKeys.offline.all })
}

/** Put new covers in the saved-covers cache and drop the covers of removed articles. */
async function syncCovers(add: (string | null)[], drop: (string | null)[]) {
  if (!('caches' in window)) return
  const cache = await caches.open(SAVED_COVERS_CACHE)
  await Promise.all(drop.filter(isUrl).map((url) => cache.delete(url)))
  await eachLimited(add.filter(isUrl), FETCH_CONCURRENCY, async (url) => {
    try {
      // no-cors: covers may live on another origin; an opaque response still displays in <img>
      const response = await fetch(url, { mode: 'no-cors' })
      if (response.ok || response.type === 'opaque') await cache.put(url, response)
    } catch {
      // The cover just won't show offline
    }
  })
}

const isUrl = (value: string | null): value is string => !!value

async function eachLimited<T>(items: T[], limit: number, task: (item: T) => Promise<void>) {
  let next = 0
  const worker = async () => {
    while (next < items.length) await task(items[next++])
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
}
