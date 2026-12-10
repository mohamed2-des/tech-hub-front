import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LangValue } from '@/types/enums'

/** The lists that open by themselves, besides the categories */
export type FeedTab = 'for-you' | 'all'

export interface FeedFilters {
  /**
   * The list named in the URL; `null` (and no category) = the front page. A category wins over it.
   */
  feed: FeedTab | null
  /** Category slug, `null` = every category */
  category: string | null
  /** Article language, `null` = every language */
  lang: LangValue | null
  /** Search term as typed */
  q: string
}

function parseFeed(value: string | null): FeedTab | null {
  return value === 'for-you' || value === 'all' ? value : null
}

function parseLang(value: string | null): LangValue | null {
  const n = Number(value)
  return n === LangValue.AR || n === LangValue.EN ? n : null
}

/**
 * Feed filters live in the URL (?feed=&category=&lang=&q=), so a filtered view can be
 * shared and survives a reload or a trip to an article and back.
 */
export function useFeedFilters() {
  const [params, setParams] = useSearchParams()

  const filters: FeedFilters = {
    feed: parseFeed(params.get('feed')),
    category: params.get('category') || null,
    lang: parseLang(params.get('lang')),
    q: params.get('q') ?? '',
  }

  const setFilters = useCallback(
    (patch: Partial<FeedFilters>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(patch)) {
            if (value === null || value === undefined || value === '') next.delete(key)
            else next.set(key, String(value))
          }
          return next
        },
        // Filter changes refine the same view; they should not pile up in history
        { replace: true, preventScrollReset: true },
      )
    },
    [setParams],
  )

  return { ...filters, setFilters }
}
