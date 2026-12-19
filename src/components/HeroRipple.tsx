import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks/useInView'
import './HeroRipple.css'

interface Ripple {
  x: number
  y: number
  born: number
  max: number
}

const LIFE_MS = 1900 // how long one ripple lives
const SPAWN_GAP_PX = 46 // pointer distance between ripples
const SPAWN_GAP_MS = 90 // minimum time between ripples
const MAX_RIPPLES = 14

/**
 * Water-ripple effect for the hero background: as the pointer moves over the hero, soft rings expand and fade
 * from the pointer's path. Canvas, full viewport width, behind the hero content. It only draws while ripples are
 * alive, and does nothing on touch devices or for visitors who prefer reduced motion.
 */
export function HeroRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    if (!canvas || !host || prefersReducedMotion()) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = r.width
      height = r.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const ripples: Ripple[] = []
    let raf = 0
    let lastX = -1e9
    let lastY = -1e9
    let lastT = 0

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height)
      const color = getComputedStyle(document.documentElement).getPropertyValue('--primary-key').trim() || '#d65c1f'
      // Orange rings are far less visible on the near-black page, so dark mode gets a stronger stroke.
      const strength = document.documentElement.dataset.theme === 'light' ? 1 : 2.2
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        const t = (now - rp.born) / LIFE_MS
        if (t >= 1) {
          ripples.splice(i, 1)
          continue
        }
        const ease = 1 - Math.pow(1 - t, 3) // ease-out: quick spread that settles
        const fade = Math.pow(1 - t, 1.9)
        // outer ring
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, 6 + ease * rp.max, 0, Math.PI * 2)
        ctx.strokeStyle = color
        ctx.globalAlpha = Math.min(1, 0.2 * strength) * fade
        ctx.lineWidth = 1
        ctx.stroke()
        // trailing inner ring gives the "water" feel
        const t2 = Math.max(0, t - 0.14)
        if (t2 > 0) {
          const ease2 = 1 - Math.pow(1 - t2, 3)
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, 4 + ease2 * rp.max * 0.62, 0, Math.PI * 2)
          ctx.globalAlpha = Math.min(1, 0.1 * strength) * fade
          ctx.lineWidth = 0.75
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
      raf = ripples.length ? requestAnimationFrame(draw) : 0
      if (!ripples.length) ctx.clearRect(0, 0, width, height)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = canvas.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) return
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const now = performance.now()
      if (now - lastT < SPAWN_GAP_MS || Math.hypot(x - lastX, y - lastY) < SPAWN_GAP_PX) return
      lastX = x
      lastY = y
      lastT = now
      ripples.push({ x, y, born: now, max: 55 + Math.random() * 35 })
      if (ripples.length > MAX_RIPPLES) ripples.shift()
      if (!raf) raf = requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-ripple" aria-hidden="true" />
}
