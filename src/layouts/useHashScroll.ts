import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** How long the page may keep shifting (articles, covers) before the target is left alone */
const SETTLE_MS = 4000

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Rendered just before <ScrollRestoration />, whose jump to a `#section` then follows the page's
 * smooth scrolling; any other navigation (back to the top of a new page) stays instant.
 */
export function HashScrollBehavior() {
  const location = useLocation()
  useLayoutEffect(() => {
    document.documentElement.style.scrollBehavior = location.hash && !reducedMotion() ? 'smooth' : ''
  }, [location])
  return null
}

/**
 * Glides to `#newsletter`, `#latest` and `#comments`, also when the target or the content above
 * it is still loading (each layout shift re-aims the same glide). Stops as soon as the reader
 * scrolls, taps or types. Readers who ask for less motion are taken there at once.
 */
export function useHashScroll() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return
    const behavior: ScrollBehavior = reducedMotion() ? 'instant' : 'smooth'
    const target = () => document.getElementById(hash.slice(1))
    const align = () => target()?.scrollIntoView({ behavior, block: 'start' })
    const observer = new ResizeObserver(align)
    observer.observe(document.body)

    // Once the glide ends, a short ring shows where it landed
    let landed = false
    const onScrollEnd = () => {
      const el = target()
      if (landed || !el || behavior === 'instant') return
      landed = true
      el.animate(
        [
          { boxShadow: '0 0 0 0 color-mix(in srgb, var(--color-accent) 0%, transparent)' },
          { boxShadow: '0 0 0 6px color-mix(in srgb, var(--color-accent) 28%, transparent)', offset: 0.35 },
          { boxShadow: '0 0 0 12px color-mix(in srgb, var(--color-accent) 0%, transparent)' },
        ],
        { duration: 1100, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      )
    }
    window.addEventListener('scrollend', onScrollEnd, { once: true })

    const stop = () => observer.disconnect()
    const timer = window.setTimeout(stop, SETTLE_MS)
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    inputs.forEach((type) => window.addEventListener(type, stop, { passive: true, once: true }))
    return () => {
      stop()
      window.clearTimeout(timer)
      window.removeEventListener('scrollend', onScrollEnd)
      inputs.forEach((type) => window.removeEventListener(type, stop))
    }
  }, [hash, key])
}
