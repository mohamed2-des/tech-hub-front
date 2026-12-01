import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { textLangProps } from '@/features/landing/format'
import { AuthorLine, StoryMeta } from '@/features/landing/parts'
import type { Article } from '@/types/models'

/** One story in a list: author line, bold title, two-line serif excerpt, meta, optional cover. */
/** `action` sits at the end of the meta line (the library uses it for "remove"). */
export function StoryRow({ article, action }: { article: Article; action?: ReactNode }) {
  const href = `/articles/${article.slug}`
  return (
    <article className="py-8">
      <AuthorLine article={article} />
      <div className="mt-3 flex items-start gap-6 sm:gap-12">
        <Link to={href} className="group min-w-0 flex-1">
          <h2 {...textLangProps(article)} className="text-pretty text-[1.25rem] font-bold leading-[1.45] text-ink sm:text-[1.5rem] rtl:text-right ltr:text-left">
            {article.title}
          </h2>
          <p {...textLangProps(article)} className="mt-2 line-clamp-2 font-serif text-[1rem] leading-[1.75] text-ink-soft rtl:text-right ltr:text-left">
            {article.excerpt}
          </p>
        </Link>
        {article.cover && (
          <Link to={href} tabIndex={-1} aria-hidden="true" className="shrink-0">
            <img src={article.cover} alt="" loading="lazy" className="h-[3.5rem] w-20 object-cover sm:h-[6.75rem] sm:w-40" />
          </Link>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <StoryMeta article={article} withCounts />
        {action}
      </div>
    </article>
  )
}

/** Placeholder rows while the first page loads; same rhythm as StoryRow so nothing jumps. */
export function StoryRowSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 motion-safe:animate-pulse">
      <div className="flex items-center gap-2">
        <span className="h-6 w-6 rounded-full bg-rule" />
        <span className="h-3 w-28 rounded-full bg-rule" />
      </div>
      <div className="mt-4 flex items-start gap-6 sm:gap-12">
        <div className="min-w-0 flex-1">
          <div className="h-5 w-11/12 rounded-full bg-rule sm:h-6" />
          <div className="mt-3 h-4 w-full rounded-full bg-rule" />
          <div className="mt-2 h-4 w-2/3 rounded-full bg-rule" />
        </div>
        <div className="h-[3.5rem] w-20 shrink-0 bg-rule sm:h-[6.75rem] sm:w-40" />
      </div>
      <div className="mt-5 h-3 w-36 rounded-full bg-rule" />
    </div>
  )
}
