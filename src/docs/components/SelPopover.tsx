import { useEffect, useLayoutEffect, useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import { createPortal } from 'react-dom'
import './SelSelect.css'

interface SelPopoverProps {
  /** The field the panel hangs off; the panel matches its width and sits just below it. */
  anchorRef: RefObject<HTMLElement | null>
  open: boolean
  /** Called on a pointer press outside both the panel and the anchor. */
  onClose: () => void
  children: ReactNode
  id?: string
  role?: string
  'aria-labelledby'?: string
  'aria-multiselectable'?: boolean
}

/**
 * Floating panel for select-style fields. It is portalled to <body> and positioned with `position: fixed`, so the
 * docs preview panel (which clips its contents) cannot cut it off. It flips above the field when there is no room
 * below, and follows the field on scroll and resize. Positioning is written straight to the element (no state), which
 * keeps it in step with the browser's scroll without extra renders.
 */
export function SelPopover({ anchorRef, open, onClose, children, id, role = 'listbox', ...aria }: SelPopoverProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!open) return
    const place = () => {
      const anchor = anchorRef.current
      const panel = panelRef.current
      if (!anchor || !panel) return
      const r = anchor.getBoundingClientRect()
      const h = panel.offsetHeight
      const below = window.innerHeight - r.bottom
      const flip = below < h + 12 && r.top > below
      panel.style.left = `${r.left}px`
      panel.style.width = `${r.width}px`
      panel.style.top = `${flip ? Math.max(8, r.top - h - 4) : r.bottom + 4}px`
    }
    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
    }
  }, [open, anchorRef])

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (panelRef.current?.contains(t) || anchorRef.current?.contains(t)) return
      onClose()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open, onClose, anchorRef])

  if (!open) return null
  return createPortal(
    <div ref={panelRef} id={id} role={role} className="sel-pop" {...aria}>
      {children}
    </div>,
    document.body,
  )
}
