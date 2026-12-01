import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { engagementService } from '@/api/services/engagement.service'
import { useAuth } from '@/features/auth/AuthContext'
import { scheduleLibrarySync } from '@/lib/offline/savedArticles'
import type { ArticleDetails } from '@/types'

type Snapshot = { previous: ArticleDetails | undefined }

/**
 * Like / unlike the open article. The heart and count change at once and roll back if the
 * request fails; the server's count then replaces the guess.
 */
export function useToggleLike(slug: string) {
  const queryClient = useQueryClient()
  const key = queryKeys.articles.detail(slug)

  return useMutation({
    mutationFn: (like: boolean) => (like ? engagementService.like(slug) : engagementService.unlike(slug)),
    onMutate: async (like): Promise<Snapshot> => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<ArticleDetails>(key)
      if (previous) {
        queryClient.setQueryData<ArticleDetails>(key, {
          ...previous,
          likes_count: Math.max(0, previous.likes_count + (like ? 1 : -1)),
          viewer: { bookmarked: previous.viewer?.bookmarked ?? false, liked: like },
        })
      }
      return { previous }
    },
    onError: (_error, _like, snapshot) => {
      if (snapshot?.previous) queryClient.setQueryData(key, snapshot.previous)
    },
    onSuccess: (res) => {
      queryClient.setQueryData<ArticleDetails>(key, (current) =>
        current ? { ...current, likes_count: res.data.likes_count, viewer: { bookmarked: current.viewer?.bookmarked ?? false, liked: res.data.liked } } : current,
      )
      // Feed rows show like counts too
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.all, refetchType: 'none' })
    },
  })
}

/** Save / unsave the open article to My Library, with the same instant feedback. */
export function useToggleBookmark(slug: string) {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const key = queryKeys.articles.detail(slug)

  return useMutation({
    mutationFn: (save: boolean) => (save ? engagementService.bookmark(slug) : engagementService.unbookmark(slug)),
    onMutate: async (save): Promise<Snapshot> => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<ArticleDetails>(key)
      if (previous) {
        queryClient.setQueryData<ArticleDetails>(key, { ...previous, viewer: { liked: previous.viewer?.liked ?? false, bookmarked: save } })
      }
      return { previous }
    },
    onError: (_error, _save, snapshot) => {
      if (snapshot?.previous) queryClient.setQueryData(key, snapshot.previous)
    },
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

/** Removes an article from the library page itself (no article cache involved). */
export function useRemoveFromLibrary() {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: (slug: string) => engagementService.unbookmark(slug),
    onSuccess: (_res, slug) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.library.all })
      queryClient.setQueryData<ArticleDetails>(queryKeys.articles.detail(slug), (current) =>
        current ? { ...current, viewer: { liked: current.viewer?.liked ?? false, bookmarked: false } } : current,
      )
      if (user) scheduleLibrarySync(user.id)
    },
  })
}
