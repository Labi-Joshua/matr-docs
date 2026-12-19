import { useEffect, useRef } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import './DrpMenu.css'

const ITEM = '[role="menuitem"]:not([aria-disabled="true"])'

interface DrpMenuProps {
  children: ReactNode
  /** Accessible name for the menu. */
  label?: string
}

/**
 * Dropdown (Figma "Dropdown"): the menu surface. Items form a roving tab stop: Tab enters the menu on one item,
 * ArrowUp/Down move between items (wrapping), Home/End jump to the ends.
 */
export function DrpMenu({ children, label = 'Menu' }: DrpMenuProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // roving tabindex: the first item is the entry point until another one takes focus
    const items = ref.current?.querySelectorAll<HTMLElement>(ITEM)
    items?.forEach((el, i) => el.setAttribute('tabindex', i === 0 ? '0' : '-1'))
  }, [children])

  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (!target.matches(ITEM)) return
    ref.current?.querySelectorAll<HTMLElement>(ITEM).forEach((el) => el.setAttribute('tabindex', el === target ? '0' : '-1'))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>(ITEM) ?? [])
    if (!items.length) return
    const at = items.indexOf(document.activeElement as HTMLElement)
    let next = -1
    if (e.key === 'ArrowDown') next = (at + 1) % items.length
    else if (e.key === 'ArrowUp') next = (at - 1 + items.length) % items.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = items.length - 1
    if (next < 0) return
    e.preventDefault()
    items[next].focus()
  }

  return (
    <div ref={ref} className="drp" role="menu" aria-label={label} onFocus={onFocus} onKeyDown={onKeyDown}>
      {children}
    </div>
  )
}

/** A group of items. With `label` it starts with the uppercase category header; groups are separated by a divider. */
export function DrpGroup({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="drp-group" role="group" aria-label={label}>
      {label && (
        <div className="drp-header" aria-hidden="true">
          {label}
        </div>
      )}
      {children}
    </div>
  )
}

interface DrpItemProps {
  /** Primary Label */
  label: string
  /** Secondary Label Text (shown when set) */
  secondaryLabel?: string
  /** Leading Icon / Leading Icon Swap */
  leadingIcon?: ReactNode
  /** Trailing Icon / Trailing Icon Swap */
  trailingIcon?: ReactNode
  /** Badge (e.g. a "New" chip) */
  badge?: ReactNode
  /** Avatar shown before the label */
  avatar?: ReactNode
  /** Static state for documentation; real hover/focus/press styles apply on their own. */
  state?: 'default' | 'hover'
  /** Use "button" when an item is shown on its own, outside a menu. */
  role?: 'menuitem' | 'button'
  disabled?: boolean
  onSelect?: () => void
}

/** Dropdown Item (Figma "Dropdown Item"): a single selectable option. */
export function DrpItem({
  label,
  secondaryLabel,
  leadingIcon,
  trailingIcon,
  badge,
  avatar,
  state = 'default',
  role = 'menuitem',
  disabled = false,
  onSelect,
}: DrpItemProps) {
  return (
    <button
      type="button"
      role={role === 'menuitem' ? 'menuitem' : undefined}
      className={`drp-item${state === 'hover' ? ' is-hover' : ''}`}
      aria-disabled={disabled || undefined}
      disabled={role === 'button' && disabled ? true : undefined}
      onClick={disabled ? undefined : onSelect}
    >
      {leadingIcon && <span className="drp-item__icon">{leadingIcon}</span>}
      {avatar && <span className="drp-item__avatar">{avatar}</span>}
      <span className="drp-item__label">{label}</span>
      {badge && <span className="drp-item__badge">{badge}</span>}
      {secondaryLabel && <span className="drp-item__secondary">{secondaryLabel}</span>}
      {trailingIcon && <span className="drp-item__icon">{trailingIcon}</span>}
    </button>
  )
}
