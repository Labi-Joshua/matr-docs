import './Quote.css'

// Figma "Quote" 193:18722 (desktop) / 195:10158 (mobile): one statement in three drawn lines, the first in full colour,
// the other two in text-tertiary. Each line is its own block so mobile wraps them separately, as in Figma.
export function Quote() {
  return (
    <section className="calm">
      <div className="calm__inner">
        <p className="calm__text">
          <span className="calm__line">Calm screens help people learn.</span>
          <span className="calm__line calm__line--dim">Every pattern earns its place by helping</span>
          <span className="calm__line calm__line--dim">someone start, continue or finish a path.</span>
        </p>
      </div>
    </section>
  )
}
