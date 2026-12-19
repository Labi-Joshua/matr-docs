import { useState } from 'react'
import { LpbIcon, LpbYouTubeMark } from './LpbIcon'
import { LpbTypeBadge } from './LpbTypeBadge'
import type { LpbResourceType } from './LpbTypeBadge'
import './LpbResourceCard.css'

export interface LpbResourceCardProps {
  /** Thumbnail image. */
  thumbnail: string
  title?: string
  meta?: string
  /** Name next to the brand mark on the thumbnail. */
  source?: string
  /** Length chip on the thumbnail. */
  length?: string
  type?: LpbResourceType
  /** Starts saved (bookmark filled). */
  defaultSaved?: boolean
  onSave?: (saved: boolean) => void
  onOpen?: () => void
}

/** A resource in the Library (Figma "Resource Card"): thumbnail with source and length, title, meta, type, Save and Open. */
export function LpbResourceCard({
  thumbnail,
  title = 'Mapping user flows',
  meta = 'UI/UX · Beginner',
  source = 'YouTube',
  length = '14:32',
  type = 'video',
  defaultSaved = false,
  onSave,
  onOpen,
}: LpbResourceCardProps) {
  const [saved, setSaved] = useState(defaultSaved)
  return (
    <article className="lpb-rcard">
      <div className="lpb-rcard__thumb">
        <img src={thumbnail} alt="" loading="lazy" decoding="async" />
        <span className="lpb-rcard__source">
          <LpbYouTubeMark size={13} />
          {source}
        </span>
        {type === 'video' && (
          <span className="lpb-rcard__play" aria-hidden="true">
            <LpbIcon name="play" size={18} />
          </span>
        )}
        <span className="lpb-rcard__length">{length}</span>
      </div>
      <div className="lpb-rcard__body">
        <h3 className="lpb-rcard__title">{title}</h3>
        <p className="lpb-rcard__meta">{meta}</p>
        <div className="lpb-rcard__foot">
          <LpbTypeBadge type={type} dot />
          <div className="lpb-rcard__actions">
            <button
              type="button"
              className={`lpb-rcard__icon${saved ? ' is-on' : ''}`}
              aria-pressed={saved}
              aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
              onClick={() => {
                setSaved((s) => !s)
                onSave?.(!saved)
              }}
            >
              <LpbIcon name="bookmark" size={16} filled={saved} />
            </button>
            <button type="button" className="lpb-rcard__icon" aria-label={`Open ${title}`} onClick={onOpen}>
              <LpbIcon name="external" size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
