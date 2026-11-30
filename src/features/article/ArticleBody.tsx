import type { ComponentPropsWithoutRef } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlightCode from './rehypeHighlightCode'

const isExternal = (href?: string) => !!href && /^https?:\/\//i.test(href)

const components: Components = {
  // Code reads left to right whatever the page direction
  pre: (props: ComponentPropsWithoutRef<'pre'>) => <pre dir="ltr" {...props} />,
  code: ({ className, ...props }: ComponentPropsWithoutRef<'code'>) => <code dir="ltr" className={className} {...props} />,
  a: ({ href, ...props }: ComponentPropsWithoutRef<'a'>) =>
    isExternal(href) ? <a href={href} target="_blank" rel="noopener noreferrer" {...props} /> : <a href={href} {...props} />,
  img: ({ alt, ...props }: ComponentPropsWithoutRef<'img'>) => <img alt={alt ?? ''} loading="lazy" {...props} />,
  // Wide tables scroll inside the reading column instead of widening the page
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className="prose-table">
      <table {...props} />
    </div>
  ),
}

/**
 * A manual article's Markdown body. Raw HTML in the source is not rendered
 * (react-markdown's default), so an article cannot inject markup or scripts.
 * Loaded lazily: the parser and grammars only ship with the article page.
 */
export default function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlightCode]} components={components}>
      {markdown}
    </Markdown>
  )
}
