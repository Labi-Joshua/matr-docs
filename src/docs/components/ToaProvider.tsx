import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ToaToast } from './ToaToast'
import { ToastContext } from './toaContext'
import type { ToastOptions } from './toaContext'
import './ToaProvider.css'

interface Item extends ToastOptions {
  id: number
}

/** One toast in the stack: closes itself after `duration`, pausing while hovered or focused. */
function ToastItem({ item, onClose }: { item: Item; onClose: () => void }) {
  const [paused, setPaused] = useState(false)
  const duration = item.duration ?? 5000

  useEffect(() => {
    if (!duration || paused) return
    const id = window.setTimeout(onClose, duration)
    return () => window.clearTimeout(id)
  }, [duration, paused, onClose])

  return (
    <div
      className="toa-item"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ToaToast
        tone={item.tone}
        titleText={item.title}
        description={!!item.description}
        actionButtons={!!item.actionLabel}
        secondaryAction={false}
        primaryLabel={item.actionLabel}
        onPrimary={() => {
          item.onAction?.()
          onClose()
        }}
        closeButton
        onClose={onClose}
      >
        {item.description}
      </ToaToast>
    </div>
  )
}

/**
 * A small toast system for the docs demo: `useToast().show({ ... })` stacks toasts inside this provider's box, newest on
 * top. Toasts auto-dismiss, pause on hover/focus, can have an action, and are announced through a polite live region.
 */
export function ToaProvider({ children, max = 4 }: { children: ReactNode; max?: number }) {
  const [items, setItems] = useState<Item[]>([])
  const next = useRef(1)

  const dismiss = useCallback((id: number) => setItems((list) => list.filter((t) => t.id !== id)), [])
  const show = useCallback(
    (options: ToastOptions) => {
      const id = next.current++
      setItems((list) => [{ ...options, id }, ...list].slice(0, max))
      return id
    },
    [max],
  )
  const api = useMemo(() => ({ show, dismiss }), [show, dismiss])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toa-viewport" role="region" aria-label="Notifications" aria-live="polite">
        {items.map((item) => (
          <ToastItem key={item.id} item={item} onClose={() => dismiss(item.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}
