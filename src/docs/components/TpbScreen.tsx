import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './TpbScreen.css'

interface TpbScreenProps {
  /** Natural size of the screen in px (desktop 1920×1024, tablet 768×1024, mobile 430×932). */
  width: number
  height: number
  /** Accessible name for the preview. */
  label: string
  children: ReactNode
  /** Cap the rendered width in px (the screen otherwise fills its container). */
  maxWidth?: number
  className?: string
}

/**
 * A live template screen rebuilt at its natural size and scaled to fit its container (Figma shows these as small
 * thumbnails of a 1920px desktop / 768px tablet / 430px mobile screen). The scale follows the container width.
 */
export function TpbScreen({ width, height, label, children, maxWidth, className = '' }: TpbScreenProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(() => (maxWidth ?? 640) / width)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={`tpb-screen ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, width: maxWidth ? `min(100%, ${maxWidth}px)` : '100%' }}
    >
      <div className="tpb-screen__inner tps" style={{ width, height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
