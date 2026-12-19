import { AshIcon } from './AshIcon'
import './AshNavItem.css'

export interface AshNavItemProps {
  label: string
  /** URL of an SVG used as a mask icon (takes the text colour). */
  icon: string
  /** Optional number badge. */
  count?: number | string
  /** The current page. */
  active?: boolean
  /** Icon-only version used by the collapsed rail; the label becomes the accessible name. */
  minimized?: boolean
  onClick?: () => void
}

/** Sidebar navigation link (Figma "Nav Item"): Default or Active, optional Count, Minimized for the rail. */
export function AshNavItem({ label, icon, count, active = false, minimized = false, onClick }: AshNavItemProps) {
  const cls = `ash ash-nav${active ? ' ash-nav--active' : ''}${minimized ? ' ash-nav--min' : ''}`
  return (
    <button
      type="button"
      className={cls}
      aria-current={active ? 'page' : undefined}
      aria-label={minimized ? label : undefined}
      title={minimized ? label : undefined}
      onClick={onClick}
    >
      <AshIcon src={icon} size={minimized ? 22 : 20} />
      {!minimized && <span className="ash-nav__label">{label}</span>}
      {!minimized && count !== undefined && <span className="ash-count">{count}</span>}
    </button>
  )
}
