import type { CSSProperties } from 'react'
import { PageFooter } from '../../components/PageFooter'
import { SreTable } from '../../components/SreTable'
import type { SreRow } from '../../components/SreTable'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Spacing.css'

// The 34 spacing variables, named by their pixel value (Figma frame 47:5862, "Scale").
const scale = [0, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256, 288, 320, 380]

const pairings: SreRow[] = [
  { code: 'Inside small controls', cells: ['4–8', 'Badge, chip padding'] },
  { code: 'Inside inputs and buttons', cells: ['10–16', 'Field and button padding'] },
  { code: 'Between related items', cells: ['8–16', 'Form fields, list rows'] },
  { code: 'Inside cards and panels', cells: ['16–24', 'Path Card, modal content'] },
  { code: 'Between sections', cells: ['40–64', 'Docs sections, page blocks'] },
  { code: 'Page margins', cells: ['20 mobile, 64+ desktop', 'Layout frames'] },
]

/** Docs page: Foundations / Spacing (Figma frame 47:5862). */
export default function Spacing() {
  const page = findPage(DOCS.spacing)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Spacing</h1>
        <p className="docs-lede">34 spacing variables named by their pixel value. Bind padding and gaps to them instead of typing numbers.</p>
      </header>

      <section className="docs-section" aria-labelledby="scale">
        <h2 id="scale" className="docs-h2">Scale</h2>
        <p className="docs-p">From 0 to 380. Most UI uses 4 to 48.</p>
        <ul className="spc-scale" aria-label="Spacing scale">
          {scale.map((n) => (
            <li key={n} className="spc-scale__row">
              <span className="spc-scale__label">{n}px</span>
              <span className="spc-scale__track" aria-hidden="true">
                <span className={`spc-scale__bar${n === 0 ? ' spc-scale__bar--zero' : ''}`} style={{ '--n': Math.max(n, 1) } as CSSProperties} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="docs-section" aria-labelledby="common-pairings">
        <h2 id="common-pairings" className="docs-h2">Common pairings</h2>
        <SreTable label="Common spacing pairings" head={['Use', 'Spacing', 'Example']} rows={pairings} />
      </section>

      {page && <PageFooter {...neighbours(page)} />}
    </div>
  )
}
