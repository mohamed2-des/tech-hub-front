import type { CSSProperties } from 'react'
import { trackColor } from '@/features/article/track'
import type { Article } from '@/types/models'

/** Hands an article's section colour to its card as `--track`. */
export const trackStyle = (article: Article) => ({ '--track': trackColor(article.category) }) as CSSProperties
