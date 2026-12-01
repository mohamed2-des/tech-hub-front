import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/api/queryKeys'
import { commentsService } from '@/api/services/comments.service'
import type { ArticleDetails, CommentPayload, ReportCommentPayload } from '@/types'

/** Top-level comments of an article (newest first) with their replies, "load more" paging. */
export const useInfiniteComments = (slug: string) =>
  useInfiniteQuery({
    queryKey: queryKeys.comments.list(slug),
    queryFn: ({ pageParam }) => commentsService.list(slug, { page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (last) => {
      const p = last.pagination
      return p && p.current_page < p.last_page ? p.current_page + 1 : undefined
    },
  })

/** After any change: reload the thread and nudge the article's comment count. */
function useRefreshThread(slug: string) {
  const queryClient = useQueryClient()
  return (countDelta: number) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.comments.list(slug) })
    if (countDelta !== 0) {
      queryClient.setQueryData<ArticleDetails>(queryKeys.articles.detail(slug), (current) =>
        current ? { ...current, comments_count: Math.max(0, current.comments_count + countDelta) } : current,
      )
    }
  }
}

export function useCreateComment(slug: string) {
  const refresh = useRefreshThread(slug)
  return useMutation({
    mutationFn: (payload: CommentPayload) => commentsService.create(slug, payload),
    onSuccess: () => refresh(1),
  })
}

export function useUpdateComment(slug: string) {
  const refresh = useRefreshThread(slug)
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: string }) => commentsService.update(id, body),
    onSuccess: () => refresh(0),
  })
}

export function useDeleteComment(slug: string) {
  const refresh = useRefreshThread(slug)
  return useMutation({
    mutationFn: (id: number) => commentsService.remove(id),
    onSuccess: () => refresh(-1),
  })
}

export const useReportComment = () =>
  useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: ReportCommentPayload }) => commentsService.report(id, payload),
  })
