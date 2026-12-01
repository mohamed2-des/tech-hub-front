import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LangValue } from '@/types/enums'

/** Which list the home feed shows when no category is picked */
export type FeedTab = 'for-you' | 'all'

export interface FeedFilters {
  /**
   * Explicit tab from the URL; `null` = the default (For you for a signed-in reader
   * with interests, All otherwise). A picked category always means All.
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
        { replace: true },
      )
    },
    [setParams],
  )

  return { ...filters, setFilters }
}
