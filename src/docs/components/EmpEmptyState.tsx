import { useId } from 'react'
import { emptyStates } from './empData'
import type { EmptyStateAction, EmptyStateVariant } from './empData'
import { emptyStateGlyphs } from './empGlyphs'
import './EmpEmptyState.css'

interface EmptyStateProps {
  variant?: EmptyStateVariant
  /** Replace the title/description from the variant. */
  title?: string
  description?: string
  /** Replace the variant's actions (pass [] for none). */
  actions?: EmptyStateAction[]
  onAction?: (label: string) => void
  className?: string
}

/**
 * Empty State (Figma "Empty State", 30 variants): the plug-and-socket illustration with the variant's glyph, a title,
 * a line of copy and optional actions. The illustration is drawn from the Figma shapes with theme tokens
 * (fill 4 body and shadow, fill 2 face, fill 1 highlight, disabled-text glyph), so it follows light and dark.
 */
export function EmptyState({ variant = 'data', title, description, actions, onAction, className = '' }: EmptyStateProps) {
  const uid = useId()
  const content = emptyStates[variant]
  const glyph = emptyStateGlyphs[variant]
  const buttons = actions ?? content.actions ?? []
  const blur = `${uid}-blur`
  return (
    <section className={`emp ${className}`} aria-label={title ?? content.title}>
      <svg className="emp__art" viewBox="0 0 320 140" width="320" height="140" fill="none" aria-hidden="true">
        <defs>
          <filter id={blur} x="106" y="84" width="108" height="22" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <ellipse className="emp__shadow" cx="160" cy="95" rx="48" ry="5" filter={`url(#${blur})`} />
        <rect className="emp__body" x="120" y="41" width="76" height="52" rx="26" />
        <circle className="emp__face" cx="172" cy="67" r="26" />
        <ellipse className="emp__highlight" cx="167" cy="51" rx="11" ry="4" />
        <path
          className="emp__glyph"
          transform={`translate(${172 - glyph.size / 2} ${68 - glyph.size / 2})`}
          d={glyph.d}
        />
      </svg>
      <div className="emp__content">
        <p className="emp__title">{title ?? content.title}</p>
        <p className="emp__text">{description ?? content.description}</p>
      </div>
      {buttons.length > 0 && (
        <div className="emp__actions">
          {buttons.map((a) => (
            <button
              key={a.label}
              type="button"
              className={`emp__btn${a.primary ? ' emp__btn--primary' : ''}`}
              onClick={() => onAction?.(a.label)}
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
