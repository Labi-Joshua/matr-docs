import { LpbButton } from './LpbButton'
import { LpbIcon } from './LpbIcon'
import './LpbUpNextCard.css'

export interface LpbUpNextCardProps {
  /** Lesson number shown in the circle and in the button label. */
  number?: number
  title?: string
  /** Meta line after the play icon, e.g. "Video · 15 min · YouTube". */
  meta?: string
  onStart?: () => void
}

/** Shown after a lesson is marked done (Figma "Up Next Card"): the next lesson and a button to start it. */
export function LpbUpNextCard({ number = 5, title = 'Mapping user flows', meta = 'Video · 15 min · YouTube', onStart }: LpbUpNextCardProps) {
  return (
    <section className="lpb-upnext" aria-label="Up next">
      <p className="lpb-upnext__label">UP NEXT</p>
      <div className="lpb-upnext__row">
        <span className="lpb-upnext__num">{number}</span>
        <div className="lpb-upnext__text">
          <p className="lpb-upnext__title">{title}</p>
          <p className="lpb-upnext__meta">
            <LpbIcon name="circlePlay" size={13} />
            {meta}
          </p>
        </div>
      </div>
      <LpbButton variant="primary" block iconAfter="arrowRight" onClick={onStart}>
        Start lesson {number}
      </LpbButton>
    </section>
  )
}
