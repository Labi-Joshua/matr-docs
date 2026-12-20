import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import iconArrow from '../assets/landing/icons/icon-arrow-right.svg'
import lightScreen from '../assets/landing/light-dark/light.webp'
import darkScreen from '../assets/landing/light-dark/dark.webp'
import './LightDark.css'

// Figma "Light & dark" 193:18724 (desktop) / 200:11407 (mobile): a 1440×700 before/after slider. The light screen sits
// underneath and the dark one is revealed from the divider rightwards. The stage is drawn at its 1440 design width and
// scaled down with --s (never below .5, where it is centre-cropped, as in the 390 mobile frame).
const STAGE_W = 1440
const SCREEN_X = 80
const SCREEN_W = 1280
const clamp = (n: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, n))

// Opening sweep: centre → left → right → centre, once, the first time the slider is mostly on screen.
const SWEEP_MS = 3200
const sweepPos = (t: number) => {
  const e = (x: number) => (1 - Math.cos(Math.PI * x)) / 2
  if (t < 0.3) return 50 - 30 * e(t / 0.3)
  if (t < 0.7) return 20 + 60 * e((t - 0.3) / 0.4)
  return 80 - 30 * e((t - 0.7) / 0.3)
}

export function LightDark() {
  const cropRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const sweepFrame = useRef(0)
  const [pos, setPos] = useState(50)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const crop = cropRef.current
    if (!crop || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setScale(clamp(entry.contentRect.width / STAGE_W, 0.5, 1)))
    ro.observe(crop)
    return () => ro.disconnect()
  }, [])

  const stopSweep = () => {
    if (sweepFrame.current) cancelAnimationFrame(sweepFrame.current)
    sweepFrame.current = 0
  }

  useEffect(() => {
    const crop = cropRef.current
    if (!crop || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / SWEEP_MS)
          setPos(sweepPos(t))
          sweepFrame.current = t < 1 ? requestAnimationFrame(tick) : 0
        }
        sweepFrame.current = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(crop)
    return () => {
      io.disconnect()
      stopSweep()
    }
  }, [])

  const moveTo = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    setPos(clamp(((clientX - rect.left) / rect.width) * 100))
  }
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    stopSweep()
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    moveTo(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX)
  }
  const endDrag = () => {
    dragging.current = false
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5
    let next: number
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = pos - step
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = pos + step
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = 100
    else return
    e.preventDefault()
    stopSweep()
    setPos(clamp(next))
  }

  // The dark screen is clipped in stage space, then converted to the screen's own 1280px box.
  const reveal = clamp(((pos / 100) * STAGE_W - SCREEN_X) / SCREEN_W * 100)

  return (
    <section className="ld">
      <div className="ld__inner">
        <h2 className="ld__title">Light or dark.<br />One switch, every screen.</h2>
        <p className="ld__sub">Every colour is a variable with a light and a dark value. Flip the mode and the whole screen follows.</p>
        <div
          ref={cropRef}
          className="ld__crop"
          style={{ '--s': scale, '--pos': pos, '--reveal': reveal } as CSSProperties}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div ref={stageRef} className="ld__stage">
            <div className="ld__screen">
              <img className="ld__img" src={lightScreen} alt="The docs in light mode" width={1280} height={800} decoding="async" />
              <div className="ld__dark">
                <img className="ld__img" src={darkScreen} alt="The docs in dark mode" width={1280} height={800} decoding="async" />
              </div>
            </div>
            <div className="ld__divider" aria-hidden="true" />
            <div
              className="ld__handle"
              role="slider"
              tabIndex={0}
              aria-label="Compare light and dark mode"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              aria-valuetext={`${Math.round(pos)}% light, ${100 - Math.round(pos)}% dark`}
              onKeyDown={onKeyDown}
            >
              <i className="ld__arrow ld__arrow--left" style={{ '--icon': `url("${iconArrow}")` } as CSSProperties} aria-hidden="true" />
              <i className="ld__arrow" style={{ '--icon': `url("${iconArrow}")` } as CSSProperties} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
