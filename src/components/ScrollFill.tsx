import { useEffect, useRef, type ElementType } from 'react'
import { prefersReducedMotion } from '../hooks/useInView'
import './ScrollFill.css'

export interface ScrollFillLine {
  text: string
  /** Extra class for this line (e.g. a dimmer colour); the fill is opacity based, so any colour works. */
  className?: string
}

interface ScrollFillProps {
  lines: ScrollFillLine[]
  /** Element to render, e.g. 'h2', 'p', 'blockquote'. */
  as?: ElementType
  className?: string
  lineClassName?: string
}

/** How far the fill runs ahead of itself, in words: bigger = softer, more overlapping wave. */
const SOFTNESS = 3
/** The block starts filling when its top is this far down the viewport, and is done when its bottom reaches END. */
const START = 0.88
const END = 0.55

/**
 * Scroll-linked text fill: words start faint and become solid one after another as the block scrolls up through
 * the viewport (and fade back if you scroll up again). It animates opacity, so the text keeps its own colour.
 * Without JS, or with reduced motion, all words are simply solid.
 */
export function ScrollFill({ lines, as: Tag = 'p', className, lineClassName }: ScrollFillProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const words = Array.from(root.querySelectorAll<HTMLElement>('.sfill__w'))
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const { top, height } = root.getBoundingClientRect()
      const r = Math.min(1, Math.max(0, (START * vh - top) / ((START - END) * vh + height)))
      const span = words.length + SOFTNESS
      words.forEach((w, i) => {
        const p = Math.min(1, Math.max(0, (r * span - i) / SOFTNESS))
        w.style.setProperty('--p', p.toFixed(3))
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      words.forEach((w) => w.style.removeProperty('--p'))
    }
  }, [])

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, li) => (
      <span key={li} className={[lineClassName, line.className].filter(Boolean).join(' ')}>
        {line.text.split(' ').map((word, wi, all) => (
          <span key={wi}>
            <span className="sfill__w">{word}</span>
            {wi < all.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
      ))}
    </Tag>
  )
}
