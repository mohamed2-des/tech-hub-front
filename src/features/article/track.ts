import type { ArticleCategory } from '@/types/models'

/**
 * Each category has its own colour, used for its chip, its
 * no-cover panel and its section mark. Every colour passes 4.5:1 with white text.
 * Assigned by category id, so a category keeps its colour across pages and sessions.
 */
const TRACKS = ['#2b6360', '#8f2c28', '#56622f', '#3a4f78', '#7d5010', '#6b3a5c'] as const

/** For articles without a category */
const NO_TRACK = '#35211a'

export function trackColor(category: ArticleCategory | null | undefined): string {
  if (!category) return NO_TRACK
  return TRACKS[Math.abs(category.id) % TRACKS.length]
}
