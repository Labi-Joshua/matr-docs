import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { Button } from './Button'
import { ThemedImg } from './ThemedImg'
import './TabbedFeature.css'

export interface FeatureTab {
  /** Tab label shown in the pill bar */
  label: string
  title: string
  body: string
  bullets: string[]
  cta: string
  /** Where the CTA goes (docs path or external URL). */
  href?: string
  /** Exported render of the Figma visual panel (dark theme) */
  image: string
  /** Same panel exported from the light theme */
  imageLight: string
  imageAlt: string
}

interface TabbedFeatureProps {
  tabs: FeatureTab[]
  /** Put the visual on the left and the copy on the right */
  visualFirst?: boolean
  /** Plain bullet rows (no dot) */
  plainBullets?: boolean
}

/** How long each tab stays up before autoplay moves to the next one. */
const AUTOPLAY_MS = 8000
/** Keep in step with the .tfeature__row.is-leaving transition in TabbedFeature.css. */
const FADE_OUT_MS = 350

// Only one tabbed section autoplays at a time: the one most in view "leads", the rest wait.
// Sections report how much of them is visible; a new leader must beat the current one by a margin (no flicker).
const MIN_VISIBLE = 0.35
const SWITCH_MARGIN = 0.15
const visibility = new Map<string, number>()
const subscribers = new Set<() => void>()
let leaderId: string | null = null

function recomputeLeader() {
  let best: string | null = null
  let bestRatio = 0
  visibility.forEach((ratio, id) => {
    if (ratio >= MIN_VISIBLE && ratio > bestRatio) {
      best = id
      bestRatio = ratio
    }
  })
  const current = leaderId !== null ? visibility.get(leaderId) ?? 0 : 0
  const next = current >= MIN_VISIBLE && bestRatio - current < SWITCH_MARGIN ? leaderId : best
  if (next !== leaderId) {
    leaderId = next
    subscribers.forEach((notify) => notify())
  }
}

function reportVisibility(id: string, ratio: number) {
  visibility.set(id, ratio)
  recomputeLeader()
}

function forgetVisibility(id: string) {
  visibility.delete(id)
  recomputeLeader()
}

function subscribeToLeader(notify: () => void) {
  subscribers.add(notify)
  return () => {
    subscribers.delete(notify)
  }
}

const getLeader = () => leaderId

/** Pill tab bar + two-column copy/visual row, with working tab switching and autoplay while in view. */
export function TabbedFeature({ tabs, visualFirst = false, plainBullets = false }: TabbedFeatureProps) {
  const [active, setActive] = useState(0)
  const uid = useId()
  // `shown` trails `active`: the old panel fades out first, then the new one is mounted and fades in.
  const [shown, setShown] = useState(0)
  const leaving = shown !== active
  const tab = tabs[shown]
  const sectionRef = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState(false)
  const [kbFocused, setKbFocused] = useState(false)
  const [inView, setInView] = useState(false) // on screen at all: the illustration motion only runs now

  // Report how much of this section is on screen; autoplay only runs for the leading section.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        reportVisibility(uid, entry.intersectionRatio)
        setInView(entry.isIntersecting)
      },
      {
        threshold: Array.from({ length: 21 }, (_, i) => i / 20),
      },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      forgetVisibility(uid)
    }
  }, [uid])
  const isLeader = useSyncExternalStore(subscribeToLeader, getLeader, () => null) === uid

  // Autoplay: while in view (and not hovered / keyboard-focused), move to the next tab after a pause.
  // `active` is a dependency, so the timer restarts whenever the tab changes, including manual picks.
  const [reducedMotion] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  const playing = isLeader && !hovered && !kbFocused && !reducedMotion && tabs.length > 1
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % tabs.length), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [playing, active, tabs.length])

  useEffect(() => {
    if (shown === active) return
    const id = window.setTimeout(() => setShown(active), FADE_OUT_MS)
    return () => window.clearTimeout(id)
  }, [active, shown])

  // Tiny pointer parallax (<= 3px) on the illustration card; mouse only, reset on leave.
  const onVisualMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3))
    e.currentTarget.style.setProperty('--py', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3))
  }
  const onVisualLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--px', '0')
    e.currentTarget.style.setProperty('--py', '0')
  }

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    setActive(next)
    document.getElementById(`${uid}-tab-${next}`)?.focus()
  }

  return (
    <section
      ref={sectionRef}
      className={`tfeature container${inView ? ' is-inview' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => setKbFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setKbFocused(false)}
    >
      <div className="tfeature__tabs" role="tablist">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            id={`${uid}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`tfeature__tab${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {i === active && playing && (
              <span className="tfeature__progress" style={{ animationDuration: `${AUTOPLAY_MS}ms` }} aria-hidden="true" />
            )}
            <span className="tfeature__tab-label">{t.label}</span>
          </button>
        ))}
      </div>

      <div
        key={shown}
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${active}`}
        className={`tfeature__row${visualFirst ? ' tfeature__row--visual-first' : ''}${leaving ? ' is-leaving' : ''}`}
      >
        <div className="tfeature__text">
          <h2 className="tfeature__title">{tab.title}</h2>
          <p className="tfeature__body">{tab.body}</p>
          <ul className={`tfeature__bullets${plainBullets ? ' tfeature__bullets--plain' : ''}`}>
            {tab.bullets.map((b) => (
              <li key={b} className="tfeature__bullet">{b}</li>
            ))}
          </ul>
          <div className="tfeature__cta"><Button variant="primary" className="btn--44" href={tab.href}>{tab.cta}</Button></div>
        </div>
        <figure className="tfeature__visual" onPointerMove={onVisualMove} onPointerLeave={onVisualLeave}>
          <div className="tfeature__card">
            <ThemedImg className="tfeature__img" dark={tab.image} light={tab.imageLight} alt={tab.imageAlt} width={548} height={460} />
          </div>
        </figure>
      </div>
    </section>
  )
}
