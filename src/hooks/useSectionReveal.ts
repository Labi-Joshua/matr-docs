import { useLayoutEffect } from 'react'
import { prefersReducedMotion } from './useInView'
import './sectionReveal.css'

/**
 * Fades in the CONTENT of each landing section as it scrolls into view (and back out when it leaves), while the
 * sections themselves, and so the page and section backgrounds, stay static. The hero has its own entrance, and
 * the footer is not part of <main>, so neither fades.
 *
 * State lives in a data-rv attribute set from here (not a class) so React re-renders never overwrite it.
 */
export function useSectionReveal() {
  useLayoutEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return
    const targets = Array.from(document.querySelectorAll<HTMLElement>('main > section:not(.lhero) > *'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => ((e.target as HTMLElement).dataset.rv = e.isIntersecting ? 'in' : 'out')),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    targets.forEach((t) => {
      t.dataset.rv = 'out'
      io.observe(t)
    })
    return () => {
      io.disconnect()
      targets.forEach((t) => delete t.dataset.rv)
    }
  }, [])
}
