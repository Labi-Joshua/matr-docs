import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './DlgLayer.css'

export type DlgOverlay = 'black' | 'transparent' | 'white' | 'blur'
export type DlgSide = 'center' | 'left' | 'right' | 'top' | 'bottom'

interface DlgLayerProps {
  open: boolean
  onClose: () => void
  /** Overlay behind the panel: black, transparent, white or blurred. */
  overlay?: DlgOverlay
  /** Where the panel sits: centred (dialog) or against an edge (drawer). */
  side?: DlgSide
  children: ReactNode
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
const EXIT_MS = 180

/**
 * Modal layer shared by Dialog and Drawer: renders into a portal above the page with the chosen overlay, locks page
 * scroll, traps Tab inside the panel, closes on Esc or an overlay click, and returns focus to the trigger on close.
 */
export function DlgLayer({ open, onClose, overlay = 'black', side = 'center', children }: DlgLayerProps) {
  // keep the layer mounted briefly after `open` turns false so the exit animation can play
  const [present, setPresent] = useState(open)
  if (open && !present) setPresent(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  })

  useEffect(() => {
    if (open) return
    const id = window.setTimeout(() => setPresent(false), EXIT_MS)
    return () => window.clearTimeout(id)
  }, [open])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const bodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFirst = () => {
      const root = rootRef.current
      if (!root) return
      const target = root.querySelector<HTMLElement>('[data-autofocus]') ?? root.querySelector<HTMLElement>(FOCUSABLE)
      ;(target ?? root.querySelector<HTMLElement>('[role="dialog"]'))?.focus()
    }
    const raf = requestAnimationFrame(focusFirst)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeRef.current()
        return
      }
      if (e.key !== 'Tab') return
      const root = rootRef.current
      if (!root) return
      const items = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) {
        e.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !root.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !root.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey, true)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = bodyOverflow
      previous?.focus?.()
    }
  }, [open])

  if (!present) return null
  return createPortal(
    <div
      ref={rootRef}
      className={`dlg-layer dlg-layer--${overlay} dlg-layer--${side}${open ? '' : ' is-closing'}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="dlg-layer__panel">{children}</div>
    </div>,
    document.body,
  )
}
