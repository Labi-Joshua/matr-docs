import { useEffect, useRef, useState } from 'react'

/**
 * True while the element is on screen. Use it to start illustration animations when a card scrolls into view
 * and to stop them when it leaves (saves work, and lets them replay on the next visit).
 *
 *   const [ref, inView] = useInView<HTMLDivElement>()
 *   <div ref={ref} className={`card${inView ? ' is-playing' : ''}`}>
 */
export function useInView<T extends HTMLElement = HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, inView] as const
}

/** True when the visitor asked the OS for reduced motion; skip decorative animation in that case. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
