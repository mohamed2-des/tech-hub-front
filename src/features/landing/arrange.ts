import type { Article } from '@/types/models'

const STRIP_SIZE = 4
const LATEST_SIZE = 5
const DONT_MISS_SIZE = 5

/**
 * Shares the newest articles between the blocks at the top of the page, so none appears twice:
 * the lead (the editors' pick, else the newest), the newest headlines, a strip with one article
 * per section, then «Don't miss» (the other picks first, and only articles with a picture).
 */
export function arrangeFrontPage(featured: Article[], newest: Article[]) {
  const lead = featured[0] ?? newest[0]
  const used = new Set(lead ? [lead.id] : [])
  const take = (from: Article[], size: number) => {
    const picked: Article[] = []
    for (const article of from) {
      if (picked.length === size) break
      if (used.has(article.id)) continue
      used.add(article.id)
      picked.push(article)
    }
    return picked
  }

  const picks = take(
    featured.filter((a) => a.cover),
    DONT_MISS_SIZE,
  )
  const latest = take(newest, LATEST_SIZE)

  const seen = new Set<number>()
  const onePerSection = newest.filter((a) => {
    if (used.has(a.id) || !a.category || seen.has(a.category.id)) return false
    seen.add(a.category.id)
    return true
  })
  // Fewer sections than places: fill with the next newest
  const strip = take([...onePerSection, ...newest], STRIP_SIZE)
  const more = take(
    newest.filter((a) => a.cover),
    DONT_MISS_SIZE - picks.length,
  )

  return { lead, latest, strip, dontMiss: [...picks, ...more] }
}
