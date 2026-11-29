import { useMemo } from 'react'
import { useLocale } from '@/features/locale/LocaleContext'
import { ArticleSource } from '@/types/enums'
import type { ArticleCategory, ArticleDetails } from '@/types/models'
import { getDemoArticles } from './demoArticles'

export interface Edition {
  lead: ArticleDetails | null
  wire: ArticleDetails[]
  tutorials: ArticleDetails[]
  reviews: ArticleDetails[]
  /** The home feed: the lead first, then everything else newest first */
  feed: ArticleDetails[]
  /** Team picks for the sidebar: featured team stories */
  picks: ArticleDetails[]
  /** Distinct categories, in first-seen order, for the tabs and topic pills */
  topics: ArticleCategory[]
  all: ArticleDetails[]
}

/**
 * The front page's content, grouped the way the edition lays it out.
 * TODO(api): replace getDemoArticles with useArticles()/useFeaturedArticles() once
 * /api/v1/web/articles exists; the grouping below stays the same.
 */
export function useEdition(): Edition {
  const { locale } = useLocale()

  return useMemo(() => {
    const all = getDemoArticles(locale)
    const team = all.filter((a) => a.source.id === ArticleSource.MANUAL)
    const lead = team.find((a) => a.is_featured) ?? team[0] ?? null
    const byDate = [...all].sort((a, b) => b.published_at.localeCompare(a.published_at))
    const topics = [...new Map(all.flatMap((a) => (a.category ? [[a.category.slug, a.category] as const] : []))).values()]
    return {
      lead,
      wire: all.filter((a) => a.source.id === ArticleSource.RSS).slice(0, 5),
      tutorials: team.filter((a) => a.category?.slug === 'tutorials' && a.id !== lead?.id).slice(0, 3),
      reviews: team.filter((a) => a.category?.slug === 'reviews').slice(0, 3),
      feed: lead ? [lead, ...byDate.filter((a) => a.id !== lead.id)] : byDate,
      picks: [...team].sort((a, b) => Number(b.is_featured) - Number(a.is_featured)).slice(0, 3),
      topics,
      all,
    }
  }, [locale])
}

export function useDemoArticle(slug: string | undefined) {
  const { all } = useEdition()
  return all.find((a) => a.slug === slug) ?? null
}
