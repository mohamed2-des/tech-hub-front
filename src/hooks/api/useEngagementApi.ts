import { useInfiniteQuery, useMutation, useQueryClient, type QueryClient, type QueryKey } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { engagementService } from '@/api/services/engagement.service'
import { useAuth } from '@/features/auth/AuthContext'
import { scheduleLibrarySync } from '@/lib/offline/savedArticles'
import type { Article } from '@/types'

type Snapshot = [QueryKey, unknown][]

/**
 * The same article can sit in several cached lists at once (the lead, the most-engaged board,
 * a category section, the detail page). A like or save patches every copy, so all cards agree.
 */
function mapArticles(data: unknown, slug: string, patch: (a: Article) => Article): unknown {
  if (Array.isArray(data)) {
    let changed = false
    const next = data.map((item) => {
      const mapped = mapArticles(item, slug, patch)
      if (mapped !== item) changed = true
      return mapped
    })
    return changed ? next : data
  }
  if (!data || typeof data !== 'object') return data
  const record = data as Record<string, unknown>
  if (typeof record.slug === 'string' && 'likes_count' in record) {
    return record.slug === slug ? patch(record as unknown as Article) : data
  }
  for (const field of ['items', 'pages'] as const) {
    if (Array.isArray(record[field])) {
      const mapped = mapArticles(record[field], slug, patch)
      return mapped === record[field] ? data : { ...record, [field]: mapped }
    }
  }
  return data
}

function patchArticleEverywhere(queryClient: QueryClient, slug: string, patch: (a: Article) => Article): Snapshot {
  const touched: Snapshot = []
  for (const root of [queryKeys.articles.all, queryKeys.library.all]) {
    for (const [key, data] of queryClient.getQueriesData({ queryKey: root })) {
      const next = mapArticles(data, slug, patch)
      if (next !== data) {
        touched.push([key, data])
        queryClient.setQueryData(key, next)
      }
    }
  }
  return touched
}

function restore(queryClient: QueryClient, snapshot: Snapshot | undefined) {
  snapshot?.forEach(([key, data]) => queryClient.setQueryData(key, data))
}

const withViewer = (a: Article, change: Partial<NonNullable<Article['viewer']>>): Article['viewer'] => ({
  liked: a.viewer?.liked ?? false,
  bookmarked: a.viewer?.bookmarked ?? false,
  ...change,
})

/**
 * Like / unlike an article from its page or any card. The heart and count change at once
 * everywhere and roll back if the request fails; the server's count then replaces the guess.
 */
export function useToggleLike(slug: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (like: boolean) => (like ? engagementService.like(slug) : engagementService.unlike(slug)),
    onMutate: async (like): Promise<Snapshot> => {
      await queryClient.cancelQueries({ queryKey: queryKeys.articles.all })
      return patchArticleEverywhere(queryClient, slug, (a) => ({
        ...a,
        likes_count: Math.max(0, a.likes_count + (like ? 1 : -1)),
        viewer: withViewer(a, { liked: like }),
      }))
    },
    onError: (_error, _like, snapshot) => restore(queryClient, snapshot),
    onSuccess: (res) => {
      patchArticleEverywhere(queryClient, slug, (a) => ({ ...a, likes_count: res.data.likes_count, viewer: withViewer(a, { liked: res.data.liked }) }))
      // The most-engaged order may have changed; refetch it on next view
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.all, refetchType: 'none' })
    },
  })
}

/** Save / unsave an article to My Library, with the same instant feedback everywhere. */
export function useToggleBookmark(slug: string) {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    mutationFn: (save: boolean) => (save ? engagementService.bookmark(slug) : engagementService.unbookmark(slug)),
    onMutate: async (save): Promise<Snapshot> => {
      await queryClient.cancelQueries({ queryKey: queryKeys.articles.all })
      return patchArticleEverywhere(queryClient, slug, (a) => ({ ...a, viewer: withViewer(a, { bookmarked: save }) }))
    },
    onError: (_error, _save, snapshot) => restore(queryClient, snapshot),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.library.all })
      // Update the copies kept for offline reading
      if (user) scheduleLibrarySync(user.id)
    },
  })
}

/** 🔒 My Library, newest saved first, with "load more". */
export const useInfiniteLibrary = (enabled = true) =>
  useInfiniteQuery({
    queryKey: queryKeys.library.all,
    queryFn: ({ pageParam }) => engagementService.library({ page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (last) => {
      const p = last.pagination
      return p && p.current_page < p.last_page ? p.current_page + 1 : undefined
    },
    enabled,
  })
