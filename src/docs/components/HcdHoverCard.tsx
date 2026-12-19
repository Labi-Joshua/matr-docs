import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './HcdHoverCard.css'

interface HcdHoverCardProps {
  /** The element people hover or focus (rendered inside a button so it works from the keyboard). */
  trigger: ReactNode
  /** Accessible name for the card, e.g. "Tenzn Jonar profile preview". */
  label: string
  /** The card content. */
  children: ReactNode
  /** Which side of the trigger the card opens on. */
  side?: 'top' | 'bottom'
  /** Alignment of the card to the trigger. */
  align?: 'center' | 'start' | 'end'
  /** Delay before opening on hover, in ms. */
  openDelay?: number
  /** Delay before closing after the pointer leaves, in ms. */
  closeDelay?: number
  /** Start open (used by the docs previews); it closes the first time the pointer or focus leaves. */
  defaultOpen?: boolean
}

/**
 * Figma "Hover Card": a 320px card that opens above (or below) a trigger on hover or keyboard focus. It stays open while
 * the pointer is over the card (so the buttons inside are reachable), closes with Esc, and is linked to the trigger with
 * aria-describedby.
 */
export function HcdHoverCard({
  trigger,
  label,
  children,
  side = 'top',
  align = 'center',
  openDelay = 200,
  closeDelay = 150,
  defaultOpen = false,
}: HcdHoverCardProps) {
  const id = useId()
  const [open, setOpen] = useState(defaultOpen)
  const timer = useRef<number>(0)
  const root = useRef<HTMLSpanElement>(null)

  const schedule = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(next), delay)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Esc closes an open card even when it was opened by hover (focus may be elsewhere).
  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return
      window.clearTimeout(timer.current)
      setOpen(false)
      if (root.current?.contains(document.activeElement)) root.current?.querySelector<HTMLElement>('.hcd__trigger')?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <span
      ref={root}
      className="hcd"
      onPointerEnter={(e) => e.pointerType !== 'touch' && schedule(true, openDelay)}
      onPointerLeave={(e) => e.pointerType !== 'touch' && schedule(false, closeDelay)}
      onFocus={() => schedule(true, 0)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) schedule(false, 0)
      }}
    >
      <button type="button" className="hcd__trigger" aria-describedby={id} aria-expanded={open} onClick={() => schedule(!open, 0)}>
        {trigger}
      </button>
      <div
        id={id}
        role="group"
        aria-label={label}
        className={`hcd__card hcd__card--${side} hcd__card--${align}${open ? ' is-open' : ''}`}
        inert={!open}
      >
        {children}
      </div>
    </span>
  )
}
