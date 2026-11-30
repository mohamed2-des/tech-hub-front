import type { Element, ElementContent, Root } from 'hast'
import { toText } from 'hast-util-to-text'
import { createLowlight } from 'lowlight'
import { visit } from 'unist-util-visit'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import php from 'highlight.js/lib/languages/php'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'

/**
 * Only the languages the team writes about; each grammar's aliases (js, ts, sh, html, yml…)
 * register with it. rehype-highlight is not used because it always bundles its 37-language
 * default set, which tripled the article page's code size.
 */
const lowlight = createLowlight({ bash, css, javascript, json, php, python, sql, typescript, xml, yaml })

const LANGUAGE_CLASS = /^(?:lang|language)-(.+)$/

function languageOf(code: Element): string | undefined {
  const classes = code.properties.className
  if (!Array.isArray(classes)) return undefined
  for (const name of classes) {
    const match = LANGUAGE_CLASS.exec(String(name))
    if (match) return match[1].toLowerCase()
  }
  return undefined
}

/**
 * Rehype plugin: highlights fenced code blocks that name a known language (```ts).
 * Blocks without a language, or with one outside the set, stay plain instead of being guessed.
 */
export default function rehypeHighlightCode() {
  return (tree: Root) => {
    visit(tree, 'element', (node, _index, parent) => {
      if (node.tagName !== 'code' || parent?.type !== 'element' || parent.tagName !== 'pre') return
      const language = languageOf(node)
      if (!language || !lowlight.registered(language)) return

      const result = lowlight.highlight(language, toText(node, { whitespace: 'pre' }))
      node.children = result.children as ElementContent[]
      const classes = Array.isArray(node.properties.className) ? node.properties.className : []
      node.properties.className = [...classes, 'hljs']
    })
  }
}
