import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { TPA_SIZES } from './tpaSizes'
import type { TpaDevice } from './tpaSizes'
import './TpaScreen.css'

interface TpaScreenProps {
  device?: TpaDevice
  /** Accessible name for the preview, e.g. "Sign in, dialog layout, desktop". */
  label: string
  children: ReactNode
  /** Rendered width in px (the screen otherwise fills its container). */
  width?: number
  className?: string
}

/**
 * A template screen built at its natural size (1920×1024 desktop, 768×1024 tablet, 430×932 mobile) and scaled down to
 * fit its container, like the thumbnails in Figma. Everything inside stays live (inputs, buttons, validation).
 */
export function TpaScreen({ device = 'desktop', label, children, width, className = '' }: TpaScreenProps) {
  const { width: w, height: h } = TPA_SIZES[device]
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState((width ?? 640) / w)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={`tpa-screen ${className}`}
      style={{ aspectRatio: `${w} / ${h}`, width: width ? `min(100%, ${width}px)` : '100%' }}
    >
      <div className={`tpa-screen__inner tpa-${device}`} style={{ width: w, height: h, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
