import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { getSavedArticle, getSavedArticles } from '@/lib/offline/savedArticles'

/** Saved copies on this device read from IndexedDB, so they work without a connection. */
export const useSavedArticles = (enabled = true) =>
  useQuery({
    queryKey: queryKeys.offline.library,
    queryFn: getSavedArticles,
    networkMode: 'always',
    staleTime: Infinity,
    retry: false,
    enabled,
  })

/** One saved copy, or null when this article isn't stored on the device. */
export const useSavedArticle = (slug: string | undefined, enabled = true) =>
  useQuery({
    queryKey: queryKeys.offline.article(slug ?? ''),
    queryFn: () => getSavedArticle(slug!),
    networkMode: 'always',
    staleTime: Infinity,
    retry: false,
    enabled: enabled && !!slug,
  })
