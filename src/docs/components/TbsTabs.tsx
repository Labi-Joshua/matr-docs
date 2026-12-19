import { useId, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import './TbsTabs.css'

export type TbsVariant = 'box' | 'neutral' | 'primary-soft' | 'primary-strong' | 'underlined' | 'underlined-alt'
export type TbsOrientation = 'horizontal' | 'vertical'

export interface TbsTabItem {
  /** Unique value, used for selection and for the optional panel ids. */
  value: string
  label: string
  icon?: ReactNode
  /** Small count badge after the label (for example unread items). */
  count?: number | string
  disabled?: boolean
}

interface TbsTabsProps {
  items: TbsTabItem[]
  /** Visual style: Box, Neutral, Primary Soft, Primary Strong, Underlined or Underlined alt. */
  variant?: TbsVariant
  /** Horizontal tab bar, or a stacked list for side navigation. */
  orientation?: TbsOrientation
  /** Uncontrolled initial selection (defaults to the first enabled tab). */
  defaultValue?: string
  /** Controlled selection. */
  value?: string
  onValueChange?: (value: string) => void
  /** Accessible name for the tab list. */
  label?: string
  /** Set when you render matching panels with id `${idBase}-panel-${value}` so tabs can reference them via aria-controls. */
  idBase?: string
  className?: string
}

/**
 * Tab list (Figma "Tabs / Horizontal" and "Tabs / Vertical", Variant × orientation). Real tab behaviour: role=tablist/tab,
 * roving tabindex, arrow keys (Left/Right or Up/Down by orientation), Home/End, disabled tabs are skipped.
 */
export function TbsTabs({
  items,
  variant = 'underlined',
  orientation = 'horizontal',
  defaultValue,
  value,
  onValueChange,
  label = 'Tabs',
  idBase,
  className = '',
}: TbsTabsProps) {
  const uid = useId()
  const base = idBase ?? uid
  const firstEnabled = items.find((i) => !i.disabled)?.value ?? items[0]?.value
  const [inner, setInner] = useState(defaultValue ?? firstEnabled)
  const selected = value ?? inner

  const select = (next: string) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const vertical = orientation === 'vertical'
    const prevKey = vertical ? 'ArrowUp' : 'ArrowLeft'
    const nextKey = vertical ? 'ArrowDown' : 'ArrowRight'
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0)
    if (!enabled.length) return
    let target: number | undefined
    if (e.key === nextKey) target = enabled[(enabled.indexOf(index) + 1) % enabled.length]
    else if (e.key === prevKey) target = enabled[(enabled.indexOf(index) - 1 + enabled.length) % enabled.length]
    else if (e.key === 'Home') target = enabled[0]
    else if (e.key === 'End') target = enabled[enabled.length - 1]
    if (target === undefined) return
    e.preventDefault()
    select(items[target].value)
    document.getElementById(`${base}-tab-${items[target].value}`)?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
      className={`tbs tbs--${orientation} tbs--${variant} ${className}`}
    >
      {items.map((item, i) => {
        const active = item.value === selected
        return (
          <button
            key={item.value}
            id={`${base}-tab-${item.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={idBase ? `${idBase}-panel-${item.value}` : undefined}
            tabIndex={active ? 0 : -1}
            disabled={item.disabled}
            className={`tbs__tab${active ? ' is-active' : ''}`}
            onClick={() => select(item.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {item.icon && <span className="tbs__icon">{item.icon}</span>}
            <span className="tbs__label">{item.label}</span>
            {item.count !== undefined && <span className="tbs__count">{item.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
