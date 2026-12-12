import type { ArticleCategory } from '@/types/models'

/**
 * Each category has its own colour, used for its chip, its
 * no-cover panel and its section mark. Every colour passes 4.5:1 with white text.
 * Assigned by category id, so a category keeps its colour across pages and sessions.
 */
const TRACKS = ['#0f6e7a', '#b4323f', '#2d7a4b', '#3b4fb8', '#9a5b0c', '#7b3fa0'] as const

/** For articles without a category */
const NO_TRACK = '#1f2433'

export function trackColor(category: ArticleCategory | null | undefined): string {
  if (!category) return NO_TRACK
  return TRACKS[Math.abs(category.id) % TRACKS.length]
}
