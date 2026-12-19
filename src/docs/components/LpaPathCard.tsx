import { useState } from 'react'
import bookOpen from '../../assets/docs/patterns/learning-paths/book-open.svg'
import clock from '../../assets/docs/patterns/learning-paths/clock.svg'
import starFilled from '../../assets/docs/patterns/learning-paths/star-filled.svg'
import starOutline from '../../assets/docs/patterns/learning-paths/star-outline.svg'
import { MaskIcon } from './Icon'
import { LpaPathCover } from './LpaPathCover'
import type { LpaTopic } from './lpaTopics'
import './LpaPathCard.css'

export type LpaLevel = 'Beginner' | 'Intermediate' | 'Advanced'
export type LpaPathStatus = 'default' | 'in-progress' | 'completed'

interface LpaPathCardProps {
  /** Path title. */
  children: string
  description: string
  lessons: string
  hours: string
  topic?: LpaTopic
  level?: LpaLevel
  status?: LpaPathStatus
  /** In progress: percent done (0-100) for the bar, and the badge text. */
  progress?: number
  progressLabel?: string
  starred?: boolean
  onStarredChange?: (starred: boolean) => void
}

/** Path in the catalogue, search results and Your paths. In progress shows the learner's progress. */
export function LpaPathCard({
  children, description, lessons, hours, topic = 'UI/UX', level = 'Beginner', status = 'default',
  progress = 0, progressLabel, starred, onStarredChange,
}: LpaPathCardProps) {
  const [inner, setInner] = useState(false)
  const on = starred ?? inner
  const toggle = () => {
    if (starred === undefined) setInner(!on)
    onStarredChange?.(!on)
  }
  const bar = status === 'completed' ? 100 : status === 'in-progress' ? progress : 0
  return (
    <article className={`lpa-card lpa-card--${status}`}>
      <div className="lpa-card__cover">
        <LpaPathCover topic={topic} />
      </div>
      <button type="button" className={`lpa-card__star${on ? ' is-on' : ''}`} aria-pressed={on} aria-label={`Save ${children}`} onClick={toggle}>
        <MaskIcon src={on ? starFilled : starOutline} size={16} />
      </button>
      {status !== 'default' && (
        <div className="lpa-card__bar" role="progressbar" aria-label="Path progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={bar}>
          <span style={{ width: `${bar}%` }} />
        </div>
      )}
      <div className="lpa-card__body">
        <div className="lpa-card__badges">
          <span className={`lpa-badge lpa-badge--${level.toLowerCase()}`}>{level}</span>
          {status === 'in-progress' && (
            <span className="lpa-badge lpa-badge--progress"><i aria-hidden="true" />{progressLabel ?? `${progress}%`}</span>
          )}
          {status === 'completed' && (
            <span className="lpa-badge lpa-badge--done">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="4.6" stroke="currentColor" strokeWidth="1" />
                <path d="M4.2 6.1l1.2 1.2 2.4-2.6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Completed
            </span>
          )}
        </div>
        <h3 className="lpa-card__title">{children}</h3>
        <p className="lpa-card__desc">{description}</p>
        <div className="lpa-card__meta">
          <span><MaskIcon src={bookOpen} size={12} />{lessons}</span>
          <span><MaskIcon src={clock} size={12} />{hours}</span>
        </div>
      </div>
    </article>
  )
}
