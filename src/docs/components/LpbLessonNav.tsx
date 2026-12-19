import { LpbButton } from './LpbButton'
import { LpbIcon } from './LpbIcon'
import './LpbLessonNav.css'

export interface LpbLessonNavProps {
  /** Centre text, e.g. "Lesson 4 of 10". */
  position?: string
  /** Not done: Mark as done + Next. Done: a Done tick + Next lesson. */
  state?: 'not-done' | 'done'
  onPrevious?: () => void
  onMarkDone?: () => void
  onNext?: () => void
}

/** Bottom bar on a lesson page (Figma "Lesson Nav"): Previous, position, Mark as done and Next. */
export function LpbLessonNav({ position = 'Lesson 4 of 10', state = 'not-done', onPrevious, onMarkDone, onNext }: LpbLessonNavProps) {
  const done = state === 'done'
  return (
    <nav className="lpb-lessonnav" aria-label="Lesson navigation">
      <LpbButton variant="ghost" icon="arrowLeft" onClick={onPrevious}>
        Previous
      </LpbButton>
      <span className="lpb-lessonnav__pos">{position}</span>
      <div className="lpb-lessonnav__right">
        {done ? (
          <>
            <span className="lpb-lessonnav__done" role="status">
              <LpbIcon name="check" size={14} />
              Done
            </span>
            <LpbButton variant="primary" iconAfter="arrowRight" onClick={onNext}>
              Next lesson
            </LpbButton>
          </>
        ) : (
          <>
            <LpbButton variant="primary" icon="check" onClick={onMarkDone}>
              Mark as done
            </LpbButton>
            <LpbButton variant="secondary" iconAfter="arrowRight" onClick={onNext}>
              Next
            </LpbButton>
          </>
        )}
      </div>
    </nav>
  )
}
