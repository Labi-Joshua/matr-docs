import type { CSSProperties } from 'react'
import cover from '../../assets/patterns/cover.webp'
import star from '../../assets/docs/using-the-system/star.svg'
import bookOpen from '../../assets/docs/using-the-system/book-open.svg'
import clock from '../../assets/docs/using-the-system/clock.svg'
import './UtsPathCard.css'

/** Single-colour icon painted with currentColor so it follows whichever theme wraps it. */
function Glyph({ src, className = '' }: { src: string; className?: string }) {
  const value = `url("${src.replace(/"/g, '%22')}")`
  return <span aria-hidden="true" className={`uts-glyph ${className}`} style={{ WebkitMaskImage: value, maskImage: value }} />
}

interface UtsPathCardProps {
  /** Rendered width in px. Every inner size scales from the 289px design. */
  width?: number
  /** Force a theme for this card (and anything inside it); omit to follow the page theme. */
  theme?: 'light' | 'dark'
  /** Show the in-progress badge and the progress bar (the Light/Dark comparison card). */
  inProgress?: boolean
}

/** The Matr Studio "Path Card" as drawn in the Using the System page (Figma Path Card 49:4071 / 49:4123). */
export function UtsPathCard({ width = 289, theme, inProgress = false }: UtsPathCardProps) {
  return (
    <div className="uts-pcard" data-theme={theme} style={{ '--w': `${width}px` } as CSSProperties}>
      <div className="uts-pcard__cover">
        <img src={cover} alt="" loading="lazy" decoding="async" />
      </div>
      <span className="uts-pcard__star">
        <Glyph src={star} />
      </span>
      <div className="uts-pcard__body">
        <div className="uts-pcard__badges">
          <span className="uts-pcard__badge uts-pcard__badge--level">Beginner</span>
          {inProgress && (
            <span className="uts-pcard__badge uts-pcard__badge--progress">
              <span className="uts-pcard__dot" />
              Lesson 3 of 12 · 25%
            </span>
          )}
        </div>
        <p className="uts-pcard__title">UI/UX Design Foundations</p>
        <p className="uts-pcard__desc">Go from layout basics to a tested prototype using free videos and articles.</p>
        <div className="uts-pcard__meta">
          <span className="uts-pcard__meta-item">
            <Glyph src={bookOpen} className="uts-pcard__meta-icon" />
            12 lessons
          </span>
          <span className="uts-pcard__meta-item">
            <Glyph src={clock} className="uts-pcard__meta-icon" />8 hrs
          </span>
        </div>
      </div>
      {inProgress && (
        <div className="uts-pcard__bar">
          <span />
        </div>
      )}
    </div>
  )
}
