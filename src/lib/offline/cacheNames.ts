/**
 * Names shared by the app and the service worker (sw/sw.ts). Covers of saved articles live in
 * their own cache so the worker can show them offline without caching every image the reader sees.
 */
export const SAVED_COVERS_CACHE = 'th-saved-covers'
