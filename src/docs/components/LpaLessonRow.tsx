import outCheck from '../../assets/docs/patterns/learning-paths/out-check.svg'
import outFile from '../../assets/docs/patterns/learning-paths/out-file.svg'
import rowPlay from '../../assets/docs/patterns/learning-paths/row-play.svg'
import { MaskIcon } from './Icon'
import './LpaLessonRow.css'

export type LpaLessonState = 'default' | 'current' | 'done'

interface LpaLessonRowProps {
  title: string
  /** e.g. "Video · 14 min · YouTube". */
  meta: string
  /** The lesson number shown in the circle (Done shows a check instead). */
  number: number | string
  /** circle-play for videos, file-text for articles. */
  type?: 'video' | 'article'
  state?: LpaLessonState
  /** Reserved for custom courses (a later phase), where lessons have graded checks. Off by default. */
  quickCheck?: boolean
  /** "lg" is the standalone row; "sm" is the tighter row used inside the Lesson Outline. */
  size?: 'lg' | 'sm'
}

/** One lesson in a path. Current is the next lesson to take; Done is marked done by the learner. */
export function LpaLessonRow({ title, meta, number, type = 'video', state = 'default', quickCheck = false, size = 'lg' }: LpaLessonRowProps) {
  return (
    <div className={`lpa-row lpa-row--${size} lpa-row--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
      <span className="lpa-row__num">
        {state === 'done' ? <MaskIcon src={outCheck} size={size === 'lg' ? 14.2 : 11.26} /> : number}
      </span>
      <span className="lpa-row__text">
        <span className="lpa-row__title">{title}</span>
        <span className="lpa-row__meta">
          <MaskIcon src={type === 'video' ? rowPlay : outFile} size={size === 'lg' ? 12.44 : 9.85} />
          {meta}
          {quickCheck && <span className="lpa-row__quick">Quick check</span>}
        </span>
      </span>
    </div>
  )
}
