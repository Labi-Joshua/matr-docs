import rowPlay from '../../assets/docs/patterns/learning-paths/row-play.svg'
import resumeArrow from '../../assets/docs/patterns/learning-paths/resume-arrow.svg'
import resumeCover from '../../assets/docs/patterns/learning-paths/resume-cover.webp'
import { MaskIcon } from './Icon'
import './LpaResumeCard.css'

interface LpaResumeCardProps {
  title: string
  next: string
  /** Caption under the bar, e.g. "4 of 10 lessons done · 40% · Last active 3 days ago". */
  progress: string
  /** Percent done (0-100) for the bar. */
  percent: number
  /** Desktop: cover on the left, copy and buttons on the right. Mobile: a stacked card. */
  layout?: 'desktop' | 'mobile'
  continueLabel?: string
  onContinue?: () => void
  onViewPath?: () => void
}

/** "Continue learning" card on Home for a path in progress: next lesson, progress, last active and a Continue button. */
export function LpaResumeCard({
  title, next, progress, percent, layout = 'desktop', continueLabel = 'Continue lesson', onContinue, onViewPath,
}: LpaResumeCardProps) {
  return (
    <section className={`lpa-resume lpa-resume--${layout}`} aria-label="Continue learning">
      <div className="lpa-resume__cover"><img src={resumeCover} alt="" loading="lazy" decoding="async" /></div>
      <div className="lpa-resume__body">
        <p className="lpa-resume__eyebrow">Continue learning</p>
        <h3 className="lpa-resume__title">{title}</h3>
        <p className="lpa-resume__next"><MaskIcon src={rowPlay} size={16} className="lpa-resume__next-icon" />{next}</p>
        <div className="lpa-resume__progress">
          <div className="lpa-resume__bar" role="progressbar" aria-label="Path progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
            <span style={{ width: `${percent}%` }} />
          </div>
          <p className="lpa-resume__caption">{progress}</p>
        </div>
        <div className="lpa-resume__actions">
          <button type="button" className="lpa-resume__btn lpa-resume__btn--primary" onClick={onContinue}>
            {continueLabel}
            <MaskIcon src={resumeArrow} size={20} className="lpa-resume__arrow" />
          </button>
          <button type="button" className="lpa-resume__btn lpa-resume__btn--secondary" onClick={onViewPath}>View path</button>
        </div>
      </div>
    </section>
  )
}
