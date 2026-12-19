import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { AppPreview, APP_PREVIEW_WIDTH } from '../components/AppPreview'
import './DarkMode.css'

// Figma "Dark mode" 82:22883 (1440×866): heading, then a light/dark comparison slider. The learner app is rebuilt in code
// (AppPreview) once per theme; the dark copy sits on top and is revealed by clip-path from the slider position rightwards.
const clamp = (n: number) => Math.min(100, Math.max(0, n))
const HINT_MS = 1400

export function DarkMode() {
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const hintFrame = useRef(0)
  const [pos, setPos] = useState(50)
  const [scale, setScale] = useState(1)

  // Scale the fixed-size previews to the stage width.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / APP_PREVIEW_WIDTH))
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  const stopHint = () => {
    if (hintFrame.current) cancelAnimationFrame(hintFrame.current)
    hintFrame.current = 0
  }

  // Intro hint: the first time the slider is mostly on screen, nudge 50 → ~62 → 50 once. Any interaction cancels it.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / HINT_MS)
          setPos(50 + 12 * Math.sin(Math.PI * t))
          hintFrame.current = t < 1 ? requestAnimationFrame(tick) : 0
        }
        hintFrame.current = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(frame)
    return () => {
      io.disconnect()
      stopHint()
    }
  }, [])

  const moveTo = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    setPos(clamp(((clientX - rect.left) / rect.width) * 100))
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    stopHint()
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
    stopHint()
    setPos(clamp(next))
  }

  return (
    <section className="dark container">
      <h2 className="dark__title">Designing in dark mode is as easy as flipping a switch</h2>
      <div
        ref={frameRef}
        className="dark__frame"
        style={{ '--pos': pos, '--s': scale } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={stageRef} className="dark__stage">
          <div className="dark__layer" data-theme="light">
            <AppPreview />
          </div>
          <div className="dark__layer dark__layer--top" data-theme="dark">
            <AppPreview />
          </div>
        </div>
        <div className="dark__divider" aria-hidden="true" />
        <div
          className="dark__handle"
          role="slider"
          tabIndex={0}
          aria-label="Compare light and dark mode"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% light, ${100 - Math.round(pos)}% dark`}
          onKeyDown={onKeyDown}
        >
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  )
}
