import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ThemedImg } from '../components/ThemedImg'
import { ScrollFill } from '../components/ScrollFill'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import search from '../assets/landing/built/search.svg'
import searchLight from '../assets/landing/built/search-light.svg'
import sparkle from '../assets/landing/built/sparkle.svg'
import './BuiltToHelp.css'

// Figma "Search label / Typing" (161:9510): each query types in (linear), holds 1.8s, clears (ease-in 0.35s),
// rests 0.45s, then the next one starts. Type durations come from the prototype.
const QUERIES = [
  { text: 'Onboarding flows', typeMs: 960 },
  { text: 'Learning paths', typeMs: 840 },
  { text: 'Empty states', typeMs: 720 },
  { text: 'Sign-in screens', typeMs: 900 },
]
const HOLD_MS = 1800
const CLEAR_MS = 350
const REST_MS = 450

type Phase = 'typed' | 'clearing' | 'empty' | 'typing'

/** Types a handful of example searches, one after another. Rests on the first query when off-screen or motion-reduced. */
function SearchLabel() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('typed')
  const [textW, setTextW] = useState<number | null>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  const animate = inView && !prefersReducedMotion()

  // Back to the resting state whenever the loop starts or stops, so a half-typed word is never left on screen.
  const [prevAnimate, setPrevAnimate] = useState(animate)
  if (prevAnimate !== animate) {
    setPrevAnimate(animate)
    setIdx(0)
    setPhase('typed')
  }

  // Each query is clipped to its own natural width, so measure it (and re-measure on font/viewport changes).
  useLayoutEffect(() => {
    const el = textRef.current
    if (!el) return
    const measure = () => setTextW(el.getBoundingClientRect().width)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [idx])

  useEffect(() => {
    if (!animate) return
    let t: number
    const q = QUERIES[idx]
    if (phase === 'typed') t = window.setTimeout(() => setPhase('clearing'), HOLD_MS)
    else if (phase === 'clearing') t = window.setTimeout(() => {
      setIdx((i) => (i + 1) % QUERIES.length)
      setPhase('empty')
    }, CLEAR_MS)
    else if (phase === 'empty') t = window.setTimeout(() => setPhase('typing'), REST_MS)
    else t = window.setTimeout(() => setPhase('typed'), q.typeMs)
    return () => window.clearTimeout(t)
  }, [animate, idx, phase])

  const open = phase === 'typed' || phase === 'typing'
  const transition =
    phase === 'typing' ? `width ${QUERIES[idx].typeMs}ms linear`
    : phase === 'clearing' ? `width ${CLEAR_MS}ms cubic-bezier(0.42, 0, 1, 1)`
    : 'none'

  return (
    <div ref={ref} className="lbh__search" aria-hidden="true">
      <span className="lbh__search-icon">
        <ThemedImg className="lbh__search-glass" dark={search} light={searchLight} />
        <img className="lbh__search-sparkle" src={sparkle} alt="" />
      </span>
      <span className="lbh__query" style={{ width: open && textW != null ? textW : 0, transition }}>
        <span ref={textRef} className="lbh__query-text">{QUERIES[idx].text}</span>
      </span>
      <span className="lbh__caret" />
    </div>
  )
}

export function BuiltToHelp() {
  return (
    <section className="lbh">
      <div className="lbh__inner">
        <ScrollFill
          as="h2"
          className="lbh__heading"
          lineClassName="lbh__line"
          lines={[{ text: 'Designing a screen took days.' }, { text: 'Now, it takes an afternoon.' }]}
        />
        <ScrollFill
          as="p"
          className="lbh__sub"
          lineClassName="lbh__line"
          lines={[
            { text: 'Every team has that one file.' },
            { text: 'The button that looks slightly different on every screen,' },
            { text: 'and nobody remembers why.' },
          ]}
        />
        <SearchLabel />
      </div>
    </section>
  )
}
