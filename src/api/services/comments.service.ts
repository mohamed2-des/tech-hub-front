import type { Comment, CommentPayload, EmptyData, PageParams, ReportCommentPayload } from '@/types'
import { del, getPaginated, patch, post } from '../client'
import { endpoints } from '../endpoints'

const e = endpoints.web

/** Article comments (app/Domain/Web/Comments). Reading is public; writing needs a confirmed email. */
export const commentsService = {
  list: (slug: string, params?: PageParams) => getPaginated<Comment>(e.comments(slug), { params }),
  create: (slug: string, payload: CommentPayload) => post<Comment>(e.comments(slug), payload),
  update: (id: number, body: string) => patch<Comment>(e.comment(id), { body }),
  remove: (id: number) => del<EmptyData>(e.comment(id)),
  report: (id: number, payload: ReportCommentPayload) => post<EmptyData>(e.reportComment(id), payload),
}
