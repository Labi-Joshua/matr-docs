import { LpbIcon, LpbYouTubeMark } from './LpbIcon'
import { LpbTypeBadge } from './LpbTypeBadge'
import type { LpbResourceType } from './LpbTypeBadge'
import './LpbResourceRow.css'

export interface LpbResourceRowProps {
  title?: string
  meta?: string
  /** Icon: a generic type icon. Brand logo: the source's mark (YouTube). */
  leading?: 'icon' | 'brand-logo'
  type?: LpbResourceType
  onOpen?: () => void
}

/** A single resource (Figma "Resource Row"): leading icon or brand logo, title and meta, a type badge and an external link. */
export function LpbResourceRow({
  title = 'Design Systems in Figma: full course',
  meta = 'Video · 1 h 12 min · YouTube',
  leading = 'icon',
  type = 'video',
  onOpen,
}: LpbResourceRowProps) {
  return (
    <div className="lpb-rrow">
      <span className="lpb-rrow__lead" aria-hidden="true">
        {leading === 'brand-logo' ? <LpbYouTubeMark size={20} /> : <LpbIcon name={type === 'article' ? 'fileText' : 'circlePlay'} size={18} />}
      </span>
      <div className="lpb-rrow__text">
        <p className="lpb-rrow__title">{title}</p>
        <p className="lpb-rrow__meta">{meta}</p>
      </div>
      <LpbTypeBadge type={type} />
      <button type="button" className="lpb-rrow__open" aria-label={`Open ${title}`} onClick={onOpen}>
        <LpbIcon name="external" size={16} />
      </button>
    </div>
  )
}
