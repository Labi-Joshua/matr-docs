import type { ReactNode } from 'react'
import { bdgAvatars } from './bdgAvatars'
import './BdgBadge.css'

export type BdgColor =
  | 'neutral' | 'primary' | 'red' | 'orange' | 'amber' | 'yellow' | 'neon' | 'green' | 'emerald' | 'teal' | 'blue' | 'purple' | 'fuchsia'
export type BdgVariant = 'soft' | 'strong' | 'outline' | 'neutral'
export type BdgSize = 20 | 24 | 28

export interface BdgBadgeProps {
  children?: ReactNode
  color?: BdgColor
  variant?: BdgVariant
  size?: BdgSize
  /** Small filled circle before the label. */
  dot?: boolean
  /** Leading icon (any 12–16px SVG). */
  icon?: ReactNode
  /** Leading emoji. */
  emoji?: string
  /** Avatar image URL. */
  avatar?: string
  /** Leading country flag (any small SVG). */
  flag?: ReactNode
  className?: string
}

/** Figma "Badge": Soft, Strong, Outline and Neutral in every utility colour, in three sizes. Theme-aware via tokens. */
export function BdgBadge({
  children = 'Label',
  color = 'neutral',
  variant = 'neutral',
  size = 20,
  dot = false,
  icon,
  emoji,
  avatar,
  flag,
  className = '',
}: BdgBadgeProps) {
  return (
    <span className={`bdg bdg--${variant} bdg--${color} bdg--${size} ${className}`.trim()}>
      {dot && <span className="bdg__dot" aria-hidden="true"><span /></span>}
      {icon && <span className="bdg__icon" aria-hidden="true">{icon}</span>}
      {emoji && <span className="bdg__emoji" aria-hidden="true">{emoji}</span>}
      {avatar && <img className="bdg__avatar" src={avatar} alt="" />}
      {flag && <span className="bdg__flag" aria-hidden="true">{flag}</span>}
      <span className="bdg__label">{children}</span>
    </span>
  )
}

export interface BdgGroupProps {
  labels?: string[]
  size?: BdgSize
  /** Called when the compact "+" button is pressed. */
  onAdd?: () => void
}

/** Figma "Badge Group": outlined avatar badges followed by a compact add button. */
export function BdgBadgeGroup({ labels = ['Label', 'Label', 'Label'], size = 24, onAdd }: BdgGroupProps) {
  return (
    <div className={`bdg-group bdg-group--${size}`}>
      {labels.map((label, i) => (
        <span className="bdg bdg--group" key={`${label}-${i}`}>
          <img className="bdg__avatar" src={bdgAvatars[i % bdgAvatars.length]} alt="" />
          <span className="bdg__label">{label}</span>
        </span>
      ))}
      <button type="button" className="bdg-group__add" aria-label="Add" onClick={onAdd}>
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

export type BdgNestedColor = 'neutral' | 'red' | 'orange' | 'amber'

export interface BdgNestedProps {
  label?: string
  description?: string
  color?: BdgNestedColor
  /** Show the trailing arrow. */
  icon?: boolean
}

/** Figma "Badge Group / Nested": a badge inside a pill, for a category and a status together. */
export function BdgNested({ label = 'Label', description = 'Description', color = 'neutral', icon = true }: BdgNestedProps) {
  return (
    <span className={`bdg-nested bdg-nested--${color}`}>
      <span className="bdg-nested__badge">{label}</span>
      <span className="bdg-nested__text">
        {description}
        {icon && (
          <svg viewBox="0 0 14 14" width="14" height="14" fill="none" aria-hidden="true">
            <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
    </span>
  )
}
