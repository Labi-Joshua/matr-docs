import { createContext, useContext, useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { ChevronDownIcon, MinusIcon, PlusIcon } from './AccIcons'
import './AccAccordion.css'

export type AccVariant = 'ghost' | 'box'

interface GroupContext {
  variant: AccVariant
}
const GroupCtx = createContext<GroupContext | null>(null)

interface AccAccordionItemProps {
  title: ReactNode
  /** Panel content shown when expanded (omit for a header-only row). */
  children?: ReactNode
  /** Icon (or any node) before the title. */
  leadSlot?: ReactNode
  /** Replaces the default expand indicator (chevron for ghost, plus/minus for box). */
  trailSlot?: ReactNode
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  disabled?: boolean
  /** Visual style when used on its own; inside <AccAccordion> the group's variant wins. */
  variant?: AccVariant
}

/** Figma "Accordion": a header row (lead slot, title, trail slot) that expands to reveal a panel. */
export function AccAccordionItem({
  title,
  children,
  leadSlot,
  trailSlot,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  disabled = false,
  variant: variantProp = 'ghost',
}: AccAccordionItemProps) {
  const group = useContext(GroupCtx)
  const variant = group?.variant ?? variantProp
  const id = useId()
  const [inner, setInner] = useState(defaultExpanded)
  const open = expanded ?? inner
  const hasPanel = children !== undefined && children !== null && children !== false

  const toggle = () => {
    if (disabled) return
    if (expanded === undefined) setInner(!open)
    onExpandedChange?.(!open)
  }

  const indicator =
    trailSlot ??
    (variant === 'box' ? (open ? <MinusIcon /> : <PlusIcon />) : <ChevronDownIcon className="acc__chevron" />)

  return (
    <div className={`acc acc--${variant}${open ? ' is-open' : ''}${disabled ? ' is-disabled' : ''}`}>
      <button
        type="button"
        id={`${id}-head`}
        className="acc__head"
        aria-expanded={hasPanel ? open : undefined}
        aria-controls={hasPanel ? `${id}-panel` : undefined}
        disabled={disabled}
        onClick={toggle}
        data-acc-head=""
      >
        {leadSlot && <span className="acc__slot">{leadSlot}</span>}
        <span className="acc__title">{title}</span>
        <span className="acc__slot acc__trail">{indicator}</span>
      </button>
      {hasPanel && (
        <div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-head`}
          className="acc__panel"
          inert={!open}
        >
          <div className="acc__panel-inner">
            <div className={`acc__body${leadSlot ? ' acc__body--indented' : ''}`}>{children}</div>
          </div>
        </div>
      )}
    </div>
  )
}

interface AccAccordionProps {
  variant?: AccVariant
  /** "single" keeps one item open at a time; "multiple" lets any number stay open. */
  type?: 'single' | 'multiple'
  /** Indexes of the items open at first. */
  defaultExpanded?: number[]
  children: ReactNode
  className?: string
}

/** A group of accordion items with arrow-key / Home / End navigation between the headers. */
export function AccAccordion({ variant = 'ghost', type = 'single', defaultExpanded = [], children, className = '' }: AccAccordionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number[]>(defaultExpanded)
  const items = (Array.isArray(children) ? children : [children]) as ReactNode[]

  const setItem = (index: number, next: boolean) =>
    setOpen((cur) => {
      if (!next) return cur.filter((i) => i !== index)
      return type === 'single' ? [index] : [...cur, index]
    })

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const heads = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>('[data-acc-head]:not(:disabled)') ?? [])
    const at = heads.indexOf(document.activeElement as HTMLButtonElement)
    if (at === -1) return
    let next = at
    if (e.key === 'ArrowDown') next = (at + 1) % heads.length
    else if (e.key === 'ArrowUp') next = (at - 1 + heads.length) % heads.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = heads.length - 1
    else return
    e.preventDefault()
    heads[next]?.focus()
  }

  return (
    <GroupCtx.Provider value={{ variant }}>
      <div ref={ref} className={`acc-group acc-group--${variant} ${className}`} onKeyDown={onKeyDown}>
        {items.map((child, i) => {
          if (!child || typeof child !== 'object' || !('props' in child)) return child
          const el = child as React.ReactElement<AccAccordionItemProps>
          return (
            <AccAccordionItem
              key={el.key ?? i}
              {...el.props}
              expanded={open.includes(i)}
              onExpandedChange={(v) => {
                setItem(i, v)
                el.props.onExpandedChange?.(v)
              }}
            />
          )
        })}
      </div>
    </GroupCtx.Provider>
  )
}
