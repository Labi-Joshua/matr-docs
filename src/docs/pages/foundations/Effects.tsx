import { PageFooter } from '../../components/PageFooter'
import { SreTable } from '../../components/SreTable'
import type { SreRow } from '../../components/SreTable'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Effects.css'

const shadows = ['e1', 'e2', 'e3'] as const

// Background blur styles (Figma frame 48:6478, "Background blur"): style name, use, strength.
const blurs: SreRow[] = [
  { code: 'Bg-Blur-sm', copy: 'Bg-Blur-sm', cells: ['Subtle frosted panels', 'Small'] },
  { code: 'Bg-Blur-md', copy: 'Bg-Blur-md', cells: ['Popovers over busy content', 'Medium'] },
  { code: 'Bg-Blur-lg', copy: 'Bg-Blur-lg', cells: ['Dialog overlays', 'Large'] },
  { code: 'Bg-Blur-xl', copy: 'Bg-Blur-xl', cells: ['Full-screen takeovers', 'Extra large'] },
]

/** Docs page: Foundations / Effects (Figma frame 48:6478). */
export default function Effects() {
  const page = findPage(DOCS.effects)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Effects</h1>
        <p className="docs-lede">
          Shadows for elevation, focus rings for keyboard focus, and background blurs for overlays. All are effect styles.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="shadows">
        <h2 id="shadows" className="docs-h2">Shadows</h2>
        <p className="docs-p">Three elevation levels. e1 for raised cards, e2 for dropdowns and popovers, e3 for dialogs.</p>
        <div className="fx-preview fx-preview--shadows">
          {shadows.map((s) => (
            <div key={s} className={`fx-card fx-card--${s}`}>
              <span className="fx-card__label">{s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section" aria-labelledby="focus-rings">
        <h2 id="focus-rings" className="docs-h2">Focus rings</h2>
        <p className="docs-p">
          Outer rings in every state and utility colour, plus softer pastel borders. Every interactive component shows one in its
          Focused state.
        </p>
        <div className="fx-preview fx-preview--rings">
          <div className="fx-chip fx-chip--neutral">
            <span className="fx-card__label">Neutral ring</span>
          </div>
          <div className="fx-chip fx-chip--primary">
            <span className="fx-card__label">Primary ring</span>
          </div>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="background-blur">
        <h2 id="background-blur" className="docs-h2">Background blur</h2>
        <p className="docs-p">Four strengths for overlays behind dialogs and drawers.</p>
        <SreTable label="Background blur styles" head={['Style', 'Use', 'Strength']} rows={blurs} />
      </section>

      {page && <PageFooter {...neighbours(page)} />}
    </div>
  )
}
