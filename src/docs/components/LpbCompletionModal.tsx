import { useRef, useState } from 'react'
import poster from '../../assets/docs/patterns/learning-paths/lpb-poster.webp'
import { LpbButton } from './LpbButton'
import { LpbCelebrationArt } from './LpbCelebrationArt'
import { LpbIcon } from './LpbIcon'
import type { LpbIconName } from './LpbIcon'
import { LpbRating } from './LpbRating'
import './LpbCompletionModal.css'

export interface LpbCompletionModalProps {
  /** Celebrate: the finish screen. Share: the share-your-achievement screen. */
  view?: 'celebrate' | 'share'
  /** Edge-to-edge layout for phones (no radius, border or max width). */
  fullScreen?: boolean
  pathTitle?: string
  heading?: string
  message?: string
  /** Learner name used on the share card. */
  name?: string
  /** Called by the close (x) buttons and by Done. */
  onClose?: () => void
  onBackToPath?: () => void
  /** Switches Celebrate -> Share. */
  onShare?: () => void
  /** Switches Share -> Celebrate. */
  onBack?: () => void
}

const stats: { icon: LpbIconName; label: string; value: string }[] = [
  { icon: 'bookOpen', label: 'Lessons', value: '10 of 10' },
  { icon: 'clock', label: 'Time', value: 'About 7 hrs' },
  { icon: 'calendar', label: 'Finished in', value: '12 days' },
]

const next: { icon: LpbIconName; title: string; meta: string }[] = [
  { icon: 'layout', title: 'UI/UX Design Foundations', meta: '12 lessons · 8 hrs' },
  { icon: 'shapes', title: 'Design Systems 101', meta: '11 lessons · 6 hrs' },
]

/** Shown when a learner finishes a path (Figma "Completion Modal"): celebrate with stats and rating, then share. */
export function LpbCompletionModal({
  view = 'celebrate',
  fullScreen = false,
  pathTitle = 'Product Design Essentials',
  heading = 'You finished Product Design Essentials',
  message = 'Ten lessons done. That’s a real step forward, Ada.',
  name = 'Ada',
  onClose,
  onBackToPath,
  onShare,
  onBack,
}: LpbCompletionModalProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const link = 'matrstudio.com/ada/product-design-essentials'
  const cls = `lpb-modal${fullScreen ? ' is-full' : ''}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${link}`)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable (insecure context / denied): nothing to do */
    }
  }

  if (view === 'share') {
    return (
      <section className={cls} aria-label="Share your achievement">
        <header className="lpb-modal__bar">
          <button type="button" className="lpb-modal__icon" aria-label="Back" onClick={onBack}>
            <LpbIcon name="arrowLeft" size={16} />
          </button>
          <h2 className="lpb-modal__bar-title">Share your achievement</h2>
          <button type="button" className="lpb-modal__icon" aria-label="Close" onClick={onClose}>
            <LpbIcon name="x" size={16} />
          </button>
        </header>
        <div className="lpb-modal__body lpb-modal__body--share">
          <div className="lpb-modal__rule" />
          <div className="lpb-modal__card">
            <img className="lpb-modal__card-img" src={poster} alt="" loading="lazy" decoding="async" />
            <div className="lpb-modal__card-body">
              <span className="lpb-modal__badge">
                <span className="lpb-modal__dot" aria-hidden="true" />
                Completed
              </span>
              <p className="lpb-modal__card-title">{pathTitle}</p>
              <p className="lpb-modal__card-meta">Completed by {name} · 10 lessons · matrstudio.com</p>
            </div>
          </div>
          <div className="lpb-modal__link">
            <LpbIcon name="link" size={14} />
            <span className="lpb-modal__link-text">{link}</span>
            <LpbButton variant="secondary" icon={copied ? 'check' : 'copy'} onClick={copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy link'}
            </LpbButton>
          </div>
          <div className="lpb-modal__two">
            <LpbButton variant="secondary" icon="barChart">
              Share on LinkedIn
            </LpbButton>
            <LpbButton variant="secondary" icon="share">
              More options
            </LpbButton>
          </div>
          <div className="lpb-modal__done">
            <LpbButton variant="strong" onClick={onClose}>
              Done
            </LpbButton>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={cls} aria-label="Path completed">
      <div className="lpb-modal__art">
        <LpbCelebrationArt />
        <button type="button" className="lpb-modal__x" aria-label="Close" onClick={onClose}>
          <LpbIcon name="x" size={14} />
        </button>
      </div>
      <div className="lpb-modal__body">
        <div className="lpb-modal__head">
          <span className="lpb-modal__badge">
            <span className="lpb-modal__dot" aria-hidden="true" />
            Path completed
          </span>
          <h2 className="lpb-modal__title">{heading}</h2>
          <p className="lpb-modal__message">{message}</p>
        </div>
        <div className="lpb-modal__rule" />
        <ul className="lpb-modal__stats">
          {stats.map((s) => (
            <li key={s.label} className="lpb-modal__stat">
              <LpbIcon name={s.icon} size={15} />
              <span>
                <span className="lpb-modal__stat-label">{s.label}</span>
                <span className="lpb-modal__stat-value">{s.value}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="lpb-modal__rate">
          <p className="lpb-modal__rate-title">How was this path?</p>
          <LpbRating size={22} label="How was this path?" />
          <p className="lpb-modal__rate-note">Your rating helps our curators keep paths useful.</p>
        </div>
        <div className="lpb-modal__next">
          <p className="lpb-modal__next-title">Keep going</p>
          {next.map((n) => (
            <div key={n.title} className="lpb-modal__path">
              <span className="lpb-modal__path-tile">
                <LpbIcon name={n.icon} size={15} />
              </span>
              <span>
                <span className="lpb-modal__path-title">{n.title}</span>
                <span className="lpb-modal__path-meta">{n.meta}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="lpb-modal__actions">
          <LpbButton variant="secondary" onClick={onBackToPath}>
            Back to path
          </LpbButton>
          <LpbButton variant="strong" icon="share" onClick={onShare}>
            Share achievement
          </LpbButton>
        </div>
      </div>
    </section>
  )
}
