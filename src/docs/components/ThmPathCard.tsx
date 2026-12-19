import star from '../../assets/docs/using-the-system/star.svg'
import bookOpen from '../../assets/docs/using-the-system/book-open.svg'
import clock from '../../assets/docs/using-the-system/clock.svg'
import cover from '../../assets/patterns/cover.webp'
import './ThmPathCard.css'

/** Single-colour icon painted with currentColor so it follows whichever theme wraps it. */
function Glyph({ src, size }: { src: string; size: number }) {
  const value = `url("${src.replace(/"/g, '%22')}")`
  return <span aria-hidden="true" className="thm-glyph" style={{ width: size, height: size, WebkitMaskImage: value, maskImage: value }} />
}

/** "Path Card" in progress (Figma 19:1782 / 48:7684): fills its container, colours come from the surrounding theme tokens. */
export function ThmPathCard() {
  return (
    <div className="thm-pcard">
      <div className="thm-pcard__cover">
        <img src={cover} alt="" loading="lazy" decoding="async" />
      </div>
      <span className="thm-pcard__star">
        <Glyph src={star} size={18} />
      </span>
      <div className="thm-pcard__body">
        <div className="thm-pcard__badges">
          <span className="thm-pcard__badge thm-pcard__badge--level">Beginner</span>
          <span className="thm-pcard__badge thm-pcard__badge--progress">
            <span className="thm-pcard__dot" />
            Lesson 3 of 12 · 25%
          </span>
        </div>
        <p className="thm-pcard__title">UI/UX Design Foundations</p>
        <p className="thm-pcard__desc">Go from layout basics to a tested prototype using free videos and articles.</p>
        <div className="thm-pcard__meta">
          <span className="thm-pcard__meta-item">
            <Glyph src={bookOpen} size={14} />
            12 lessons
          </span>
          <span className="thm-pcard__meta-item">
            <Glyph src={clock} size={14} />8 hrs
          </span>
        </div>
      </div>
      <div className="thm-pcard__bar">
        <span />
      </div>
    </div>
  )
}
