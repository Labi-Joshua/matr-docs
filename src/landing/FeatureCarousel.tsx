import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { Link } from '../components/Link'
import { ThemedImg } from '../components/ThemedImg'
import { DOCS } from '../docs/paths'
import iconArrow from '../assets/landing/icons/icon-arrow-right.svg'
import iconBookOpen from '../assets/landing/icons/icon-book-open.svg'
import iconCheck from '../assets/landing/icons/icon-check.svg'
import iconCirclePlay from '../assets/landing/icons/icon-circle-play.svg'
import iconClock from '../assets/landing/icons/icon-clock.svg'
import iconComponent from '../assets/landing/icons/icon-component.svg'
import iconFigma from '../assets/landing/icons/icon-figma.svg'
import iconFileText from '../assets/landing/icons/icon-file-text.svg'
import iconRoute from '../assets/landing/icons/icon-route.svg'
import iconSparkles from '../assets/landing/icons/icon-sparkles.svg'
import iconTrendingUp from '../assets/landing/icons/icon-trending-up.svg'
import dark1 from '../assets/landing/feature-carousel/dark-1.webp'
import dark2 from '../assets/landing/feature-carousel/dark-2.webp'
import dark3 from '../assets/landing/feature-carousel/dark-3.webp'
import dark4 from '../assets/landing/feature-carousel/dark-4.webp'
import light1 from '../assets/landing/feature-carousel/light-1.webp'
import light2 from '../assets/landing/feature-carousel/light-2.webp'
import light3 from '../assets/landing/feature-carousel/light-3.webp'
import light4 from '../assets/landing/feature-carousel/light-4.webp'
import './FeatureCarousel.css'

// Figma "Frame 1707479869" 193:18729 (desktop, swipe carousel 216:14916) / 195:10165 (mobile card strip).
// Desktop: 1100px cards, 200px apart, moved by drag, the arrows, the dots or the keyboard. Mobile: a native scroll-snap strip.

interface Slide {
  title: [string, string]
  cta: string
  to: string
  note: string
  icons: string[]
  dark: string
  light: string
}

const slides: Slide[] = [
  {
    title: ['Components that', 'think ahead for you.'], cta: 'Browse components', to: DOCS.components,
    note: 'Variants and nested parts for real product work',
    icons: [iconComponent, iconCheck, iconRoute, iconBookOpen, iconFigma], dark: dark1, light: light1,
  },
  {
    title: ['Styles, tokens', 'and icons. All set.'], cta: 'Explore foundations', to: DOCS.foundations,
    note: '169 colour variables, light and dark',
    icons: [iconSparkles, iconTrendingUp, iconClock, iconBookOpen, iconFigma], dark: dark2, light: light2,
  },
  {
    title: ['Assets, sorted.', 'No more hunting.'], cta: 'See all assets', to: DOCS.assets,
    note: '30 illustrated empty states',
    icons: [iconCirclePlay, iconFileText, iconSparkles, iconRoute, iconFigma], dark: dark3, light: light3,
  },
  {
    title: ['One set of docs.', 'For the whole team.'], cta: 'Read the docs', to: DOCS.introduction,
    note: 'A docs page for every component',
    icons: [iconBookOpen, iconFileText, iconRoute, iconCheck, iconFigma], dark: dark4, light: light4,
  },
]

const WIDE_QUERY = '(min-width: 1100px)'
const MOBILE_PITCH = 326 // card 310 + gap 16
const DRAG_START = 6
const SWIPE_AT = 60

function Icon({ src, size }: { src: string; size: number }) {
  return <i className="fc-icon" style={{ '--icon': `url("${src}")`, width: size, height: size } as CSSProperties} aria-hidden="true" />
}

export function FeatureCarousel() {
  const [wide, setWide] = useState(() => typeof window === 'undefined' || window.matchMedia(WIDE_QUERY).matches)
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ id: -1, startX: 0, startT: 0, active: false, moved: false })
  const last = slides.length - 1

  // Crossing the breakpoint swaps between the transform track and the scroll strip, so start again from the first card.
  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY)
    const onChange = () => {
      setWide(mq.matches)
      setIndex(0)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const goTo = (i: number) => {
    const next = Math.min(last, Math.max(0, i))
    setIndex(next)
    if (!wide) trackRef.current?.scrollTo({ left: next * MOBILE_PITCH, behavior: 'smooth' })
  }
  // The arrows wrap round so both always look and work the same.
  const step = (dir: 1 | -1) => goTo(index + dir < 0 ? last : index + dir > last ? 0 : index + dir)

  // Mobile strip: the dots follow the scroll position.
  const onScroll = () => {
    if (wide || !trackRef.current) return
    setIndex(Math.min(last, Math.max(0, Math.round(trackRef.current.scrollLeft / MOBILE_PITCH))))
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!wide || (e.pointerType === 'mouse' && e.button !== 0)) return
    drag.current = { id: e.pointerId, startX: e.clientX, startT: performance.now(), active: true, moved: false }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d.active || e.pointerId !== d.id) return
    const dx = e.clientX - d.startX
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_START) return
      d.moved = true
      setDragging(true)
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    // rubber-band past the first and last card
    const atEdge = (index === 0 && dx > 0) || (index === last && dx < 0)
    setDragX(atEdge ? dx * 0.25 : dx)
  }
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d.active || e.pointerId !== d.id) return
    d.active = false
    if (!d.moved) return
    const dx = e.clientX - d.startX
    const fast = Math.abs(dx) / Math.max(1, performance.now() - d.startT) > 0.5
    setDragging(false)
    setDragX(0)
    if (Math.abs(dx) > SWIPE_AT || (fast && Math.abs(dx) > 20)) goTo(index + (dx < 0 ? 1 : -1))
  }
  // A drag must not count as a click on the link underneath it.
  const onClickCapture = (e: MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') step(-1)
    else if (e.key === 'ArrowRight') step(1)
    else return
    e.preventDefault()
  }

  return (
    <section className="fc" aria-roledescription="carousel" aria-label="Everything in the system" onKeyDown={onKeyDown}>
      <div className="fc__inner">
        <h2 className="fc__title">Everything in the system.<br />One swipe away.</h2>
        <div className="fc__view">
          {/* The clip stops the cards at the content max width and fades them out there (controls sit outside it). */}
          <div className="fc__clip">
          <div
            ref={trackRef}
            className={`fc__track${dragging ? ' is-dragging' : ''}`}
            style={{ '--i': index, '--drag': `${dragX}px` } as CSSProperties}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={onClickCapture}
            // Mobile strips are tabbable so keyboard users can scroll them.
            tabIndex={wide ? undefined : 0}
          >
            {slides.map((s, i) => (
              <article
                key={s.cta}
                className="fc__card"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
                inert={wide && i !== index ? true : undefined}
              >
                <div className="fc__text">
                  <h3 className="fc__heading">{s.title[0]}<br />{s.title[1]}</h3>
                  <div className="fc__cta">
                    <Link className="fc__btn" to={s.to} draggable={false}>{s.cta}</Link>
                    <p className="fc__note">{s.note}</p>
                  </div>
                  <div className="fc__icons">
                    {s.icons.map((src, k) => <Icon key={`${src}-${k}`} src={src} size={36} />)}
                  </div>
                </div>
                <div className="fc__visual">
                  <div className="fc__screen">
                    <ThemedImg dark={s.dark} light={s.light} alt="" width={840} height={642} loading="lazy" draggable={false} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          </div>
          <div className="fc__controls">
            <div className="fc__dots">
              {slides.map((s, i) => (
                <button
                  key={s.cta}
                  type="button"
                  className={`fc__dot${i === index ? ' is-active' : ''}`}
                  aria-label={`Go to card ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <div className="fc__arrows">
              <button type="button" className="fc__arrow fc__arrow--prev" aria-label="Previous card" onClick={() => step(-1)}>
                <Icon src={iconArrow} size={20} />
              </button>
              <button type="button" className="fc__arrow" aria-label="Next card" onClick={() => step(1)}>
                <Icon src={iconArrow} size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <p className="fc__live" aria-live="polite">{`Card ${index + 1} of ${slides.length}`}</p>
    </section>
  )
}
