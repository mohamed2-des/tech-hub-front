import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** How long the page may keep shifting (articles, covers) before the target is left alone */
const SETTLE_MS = 4000

/**
 * Brings `#newsletter`, `#latest` and `#comments` into view, also when the target or the content
 * above it is still loading. Stops as soon as the reader scrolls, taps or types.
 */
export function useHashScroll() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return
    const align = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' })
    const observer = new ResizeObserver(align)
    observer.observe(document.body)
    const stop = () => observer.disconnect()
    const timer = window.setTimeout(stop, SETTLE_MS)
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    inputs.forEach((type) => window.addEventListener(type, stop, { passive: true, once: true }))
    return () => {
      stop()
      window.clearTimeout(timer)
      inputs.forEach((type) => window.removeEventListener(type, stop))
    }
  }, [hash, key])
}
