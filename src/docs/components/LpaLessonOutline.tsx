import { useState } from 'react'
import outArrowLeft from '../../assets/docs/patterns/learning-paths/out-arrow-left.svg'
import outToggle from '../../assets/docs/patterns/learning-paths/out-toggle.svg'
import { MaskIcon } from './Icon'
import { LpaLessonRow } from './LpaLessonRow'
import type { LpaLessonState } from './LpaLessonRow'
import './LpaLessonOutline.css'

export interface LpaOutlineLesson {
  title: string
  meta: string
  type: 'video' | 'article'
  state: LpaLessonState
}

interface LpaLessonOutlineProps {
  pathTitle: string
  /** e.g. "3 of 10 lessons done · 30%". */
  progress: string
  percent: number
  lessons: LpaOutlineLesson[]
  /** Collapsed bar text: the next lesson, and the position ("4/10"). */
  nextLesson: string
  position: string
  defaultState?: 'expanded' | 'collapsed'
  /** Shows the fold-back chevron on the expanded outline (turn on for mobile). */
  collapseToggle?: boolean
  onPathOverview?: () => void
}

/** Path outline beside a lesson. Expanded: the full lesson list. Collapsed: a compact bar showing the next lesson; tap to expand. */
export function LpaLessonOutline({
  pathTitle, progress, percent, lessons, nextLesson, position, defaultState = 'expanded', collapseToggle = false, onPathOverview,
}: LpaLessonOutlineProps) {
  const [state, setState] = useState(defaultState)

  if (state === 'collapsed') {
    return (
      <button type="button" className="lpa-outline lpa-outline--collapsed" aria-expanded="false" onClick={() => setState('expanded')}>
        <span className="lpa-outline__row">
          <span className="lpa-outline__next">{nextLesson}</span>
          <MaskIcon src={outToggle} size={15.8} />
        </span>
        <span className="lpa-outline__meta"><span>{pathTitle}</span><span aria-hidden="true">·</span><span>{position}</span></span>
        <span className="lpa-outline__bar" aria-hidden="true"><span style={{ width: `${percent}%` }} /></span>
      </button>
    )
  }

  return (
    <nav className="lpa-outline" aria-label={`${pathTitle} outline`}>
      <div className="lpa-outline__head">
        <div className="lpa-outline__row">
          <p className="lpa-outline__title">{pathTitle}</p>
          {collapseToggle && (
            <button type="button" className="lpa-outline__toggle" aria-expanded="true" aria-label="Collapse outline" onClick={() => setState('collapsed')}>
              <MaskIcon src={outToggle} size={15.8} className="lpa-outline__flip" />
            </button>
          )}
        </div>
        <p className="lpa-outline__sub">{progress}</p>
        <div className="lpa-outline__bar" role="progressbar" aria-label="Path progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
          <span style={{ width: `${percent}%` }} />
        </div>
      </div>
      <div className="lpa-outline__lessons">
        {lessons.map((l, i) => (
          <LpaLessonRow key={l.title} size="sm" number={i + 1} title={l.title} meta={l.meta} type={l.type} state={l.state} />
        ))}
      </div>
      <button type="button" className="lpa-outline__overview" onClick={onPathOverview}>
        <MaskIcon src={outArrowLeft} size={12.66} />
        Path overview
      </button>
    </nav>
  )
}
