import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LpbIcon } from './LpbIcon'
import type { LpbIconName } from './LpbIcon'
import './LpbButton.css'

export type LpbButtonVariant = 'primary' | 'soft' | 'secondary' | 'ghost' | 'strong'

interface LpbButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LpbButtonVariant
  /** Icon before the label. */
  icon?: LpbIconName
  /** Icon after the label. */
  iconAfter?: LpbIconName
  /** Stretch to the width of the container. */
  block?: boolean
  children: ReactNode
}

/** Compact button used inside the learning-path components (Lesson Nav, Up Next, Article Preview, Completion Modal). */
export function LpbButton({ variant = 'secondary', icon, iconAfter, block = false, className = '', children, type = 'button', ...rest }: LpbButtonProps) {
  return (
    <button type={type} className={`lpb-btn lpb-btn--${variant}${block ? ' lpb-btn--block' : ''} ${className}`} {...rest}>
      {icon && <LpbIcon name={icon} size={14} />}
      <span>{children}</span>
      {iconAfter && <LpbIcon name={iconAfter} size={14} />}
    </button>
  )
}
