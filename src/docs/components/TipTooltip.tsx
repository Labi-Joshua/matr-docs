import { cloneElement, useEffect, useId, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import './TipTooltip.css'

export type TipArrow =
  | 'none'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'upper-left'
  | 'upper-center'
  | 'upper-right'
  | 'left-center'
  | 'right-center'

export interface TipTooltipProps {
  /** Short text shown on its own (simple) or under the title (detailed). */
  description?: string
  /** Bold first line; only shown when `detailed`. */
  title?: string
  /** Larger card layout with a title, optional icon and optional image. */
  detailed?: boolean
  /** Small leading icon (detailed only). */
  icon?: ReactNode
  /** Image URL shown above the text (detailed only). */
  image?: string
  /** Outlined, lighter-weight style: border and secondary text instead of the filled style. */
  lightVariant?: boolean
  /** Where the arrow sits. `bottom-*` points down (tooltip above its target), `upper-*` points up (below its target). */
  arrow?: TipArrow
  id?: string
  className?: string
}

/**
 * Figma "Tooltip": a small floating label. Styled only with theme tokens, so it follows light and dark.
 * Render it directly to show it open, or wrap a target in <TipTrigger> to show it on hover / focus.
 */
export function TipTooltip({
  description = 'This is a Tooltip Description.',
  title = 'Enter Title Here',
  detailed = false,
  icon,
  image,
  lightVariant = false,
  arrow = 'none',
  id,
  className = '',
}: TipTooltipProps) {
  const classes = ['tip', lightVariant && 'tip--light', detailed && 'tip--detailed', arrow !== 'none' && `tip--arrow-${arrow}`, className]
    .filter(Boolean)
    .join(' ')
  return (
    <div role="tooltip" id={id} className={classes}>
      {detailed ? (
        <>
          {image && <img className="tip__image" src={image} alt="" width={216} height={96} />}
          <div className="tip__row">
            {icon && <span className="tip__icon" aria-hidden="true">{icon}</span>}
            <div className="tip__text">
              <p className="tip__title">{title}</p>
              <p className="tip__desc">{description}</p>
            </div>
          </div>
        </>
      ) : (
        <p className="tip__desc tip__desc--simple">{description}</p>
      )}
      {arrow !== 'none' && <span className="tip__arrow" aria-hidden="true" />}
    </div>
  )
}

interface TipTriggerProps extends Omit<TipTooltipProps, 'id' | 'className'> {
  /** The single element that shows the tooltip. It must be focusable (a button, link or input) for keyboard users. */
  children: ReactElement<{ 'aria-describedby'?: string }>
  /** Milliseconds to wait before showing. */
  delay?: number
}

/** Shows a <TipTooltip> when its child is hovered or focused; Escape dismisses it; the child gets aria-describedby. */
export function TipTrigger({ children, delay = 150, arrow = 'bottom-center', ...tooltip }: TipTriggerProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const show = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(true), delay)
  }
  const hide = () => {
    window.clearTimeout(timer.current)
    setOpen(false)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Escape dismisses an open tooltip even when it was opened by hover only (no focus inside the trigger).
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <span
      className={`tip-trigger tip-trigger--${arrow}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {cloneElement(children, { 'aria-describedby': open ? id : undefined })}
      {open && <TipTooltip {...tooltip} arrow={arrow} id={id} className="tip-trigger__tip" />}
    </span>
  )
}
