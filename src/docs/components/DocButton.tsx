import { cloneElement, isValidElement } from 'react'
import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react'
import './DocButton.css'

export type DocButtonVariant = 'strong' | 'soft' | 'outline' | 'ghost'
export type DocButtonColor = 'primary' | 'neutral' | 'destructive'
export type DocButtonSize = 28 | 32 | 36 | 40 | 44 | 48
/** Sizes can be written as numbers (size={40}) or quoted strings (size="40"), as in the Figma code samples. */
export type DocButtonSizeInput = DocButtonSize | `${DocButtonSize}`
export type DocButtonState = 'default' | 'hover' | 'focused' | 'disabled'

export interface DocButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  variant?: DocButtonVariant
  color?: DocButtonColor
  size?: DocButtonSizeInput
  /** Docs only: pin the visual state (the real :hover / :focus-visible / :disabled styles still work when omitted). */
  state?: DocButtonState
  leadIcon?: ReactNode
  trailIcon?: ReactNode
  /** Square button for a single icon. Needs an accessible name (aria-label). */
  iconOnly?: boolean
  /** Render the single child element (for example a link) with the button styles instead of a <button>. */
  asChild?: boolean
}

/**
 * Live implementation of the Figma "Button / Primary" component: 4 variants × 3 colours × 6 sizes × 4 states,
 * styled only with theme tokens (see DocButton.css), so it follows light and dark.
 */
export function DocButton({
  variant = 'strong',
  color = 'primary',
  size = 36,
  state,
  leadIcon,
  trailIcon,
  iconOnly = false,
  asChild = false,
  disabled,
  className = '',
  children,
  type = 'button',
  ...rest
}: DocButtonProps) {
  const isDisabled = disabled || state === 'disabled'
  const classes = [
    'dbtn',
    `dbtn--${variant}`,
    `dbtn--${color}`,
    `dbtn--s${Number(size)}`,
    iconOnly ? 'dbtn--icon' : '',
    state && state !== 'default' ? `is-${state}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const inner = (label: ReactNode) => (
    <>
      {leadIcon && <span className="dbtn__icon" aria-hidden="true">{leadIcon}</span>}
      {!iconOnly && label !== undefined && label !== null && <span className="dbtn__label">{label}</span>}
      {trailIcon && <span className="dbtn__icon" aria-hidden="true">{trailIcon}</span>}
    </>
  )

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string; children?: ReactNode }>
    return cloneElement(
      child,
      { className: [classes, child.props.className].filter(Boolean).join(' '), ...(isDisabled ? { 'aria-disabled': true } : {}) } as object,
      inner(child.props.children),
    )
  }

  return (
    <button type={type} className={classes} disabled={isDisabled} {...rest}>
      {inner(children)}
    </button>
  )
}
