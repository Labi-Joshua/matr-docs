import circleCheck from '../../assets/dark-mode/app/circle-check.svg'
import starBadge from '../../assets/dark-mode/app/star-badge.svg'
import { AshIcon } from './AshIcon'
import { AshProgressRing } from './AshProgressRing'
import type { AshProgress } from './AshProgressRing'
import './AshPathNavItem.css'

export type AshPathStatus = 'in-progress' | 'not-started' | 'completed'

export interface AshPathNavItemProps {
  label: string
  /** Second line, e.g. "Lesson 3 of 12 · 25%". */
  meta: string
  /** URL of an SVG used as a mask icon. */
  icon: string
  /** Adds the star badge (starred paths are pinned to the top of the list). */
  starred?: boolean
  status?: AshPathStatus
  /** Ring value for the in-progress status. */
  progress?: AshProgress
  /** Icon-only version used by the collapsed rail. */
  minimized?: boolean
  onClick?: () => void
}

/** A learning path in the "Your paths" list (Figma "Path Nav Item"): icon with optional star, title, meta line and a progress ring. */
export function AshPathNavItem({
  label,
  meta,
  icon,
  starred = false,
  status = 'in-progress',
  progress = 25,
  minimized = false,
  onClick,
}: AshPathNavItemProps) {
  const lead = (
    <span className="ash-pnav__lead">
      <AshIcon src={icon} size={minimized ? 22 : 20} />
      {starred && (
        <span className="ash-pnav__star">
          <AshIcon src={starBadge} size={10} />
        </span>
      )}
    </span>
  )
  if (minimized) {
    return (
      <button type="button" className="ash ash-pnav ash-pnav--min" aria-label={`${label}, ${meta}`} title={label} onClick={onClick}>
        {lead}
      </button>
    )
  }
  return (
    <button type="button" className="ash ash-pnav" onClick={onClick}>
      {lead}
      <span className="ash-pnav__text">
        <span className="ash-pnav__title">{label}</span>
        <span className="ash-pnav__meta">{meta}</span>
      </span>
      {status === 'completed' ? (
        <AshIcon src={circleCheck} size={18} className="ash-pnav__done" />
      ) : (
        <AshProgressRing progress={status === 'not-started' ? 0 : progress} />
      )}
    </button>
  )
}
