import { PageFooter } from '../../components/PageFooter'
import { TypRow } from '../../components/TypRow'
import type { TypStyle } from '../../components/TypRow'
import { TypSizeTable } from '../../components/TypSizeTable'
import type { TypSizeRow } from '../../components/TypSizeTable'
import { TypSpecimen } from '../../components/TypSpecimen'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const HEADING_SAMPLE = 'Learn design, one path at a time'
const BODY_SAMPLE = 'Matr Studio turns free resources into structured learning paths.'

// Samples are set exactly as drawn in Figma frame 45:4776. Note for designers: in the Figma specimens Heading 2 to 5 are drawn
// in Medium with their own tracking (and Heading 2 at 52 / 58) while the labels say "Semibold" and "48 / 60"; the labels are
// kept verbatim, and the rendered values below follow the drawn specimens.
const headings: TypStyle[] = [
  { name: 'Heading 1 / Semibold', metrics: '64 / 72', family: 'header', size: 64, lineHeight: 72, weight: 600, tracking: -0.64 },
  { name: 'Heading 2 / Semibold', metrics: '48 / 60', family: 'header', size: 52, lineHeight: 58, weight: 500, tracking: -1.56 },
  { name: 'Heading 3 / Semibold', metrics: '40 / 48', family: 'header', size: 40, lineHeight: 48, weight: 500, tracking: -1.2 },
  { name: 'Heading 4 / Semibold', metrics: '32 / 40', family: 'header', size: 32, lineHeight: 40, weight: 500, tracking: -0.64 },
  { name: 'Heading 5 / Semibold', metrics: '24 / 32', family: 'header', size: 24, lineHeight: 32, weight: 500, tracking: -0.48 },
  { name: 'Heading 6 / Semibold', metrics: '20 / 28', family: 'header', size: 20, lineHeight: 28, weight: 600, tracking: -0.2 },
]

const body: TypStyle[] = [
  { name: 'Body 18 / Regular', metrics: '18 / 28', family: 'body', size: 18, lineHeight: 28, weight: 400, tracking: -0.18 },
  { name: 'Body 16 / Regular', metrics: '16 / 24', family: 'body', size: 16, lineHeight: 24, weight: 400, tracking: -0.16 },
  { name: 'Body 16 / Paragraph', metrics: '16 / 28', family: 'body', size: 16, lineHeight: 28, weight: 400, tracking: -0.16 },
  { name: 'Body 14 / Regular', metrics: '14 / 20', family: 'body', size: 14, lineHeight: 20, weight: 400, tracking: -0.14 },
  { name: 'Body 13 / Regular', metrics: '13 / 18', family: 'body', size: 13, lineHeight: 18, weight: 400, tracking: -0.13 },
  { name: 'Body 12 / Regular', metrics: '12 / 16', family: 'body', size: 12, lineHeight: 16, weight: 400, tracking: -0.12 },
  { name: 'Body 14 / Capitalized', metrics: '14 / 24', family: 'body', size: 14, lineHeight: 24, weight: 500, tracking: 0.42, uppercase: true },
]

const responsive: TypSizeRow[] = [
  { style: 'Heading 1', sizes: '64 / 48 / 36 / 64', lineHeight: '72 / 60 / 44 / 72' },
  { style: 'Heading 2', sizes: '48 / 40 / 32 / 48', lineHeight: '60 / 48 / 40 / 60' },
  { style: 'Heading 3', sizes: '40 / 36 / 30 / 40', lineHeight: '48 / 44 / 38 / 48' },
  { style: 'Heading 4', sizes: '32 / 30 / 28 / 32', lineHeight: '40 / 38 / 36 / 40' },
  { style: 'Heading 5', sizes: '24 on every device', lineHeight: '32' },
  { style: 'Heading 6', sizes: '20 on every device', lineHeight: '28' },
]

/** Docs page: Foundations / Typography (Figma frame 45:4776). */
export default function Typography() {
  const page = findPage(DOCS.typography)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Typography</h1>
        <p className="docs-lede">
          Manrope for every heading and body style. Sizes and line heights are variables, so headings step down on tablet and
          mobile.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="typeface">
        <h2 id="typeface" className="docs-h2">Typeface</h2>
        <p className="docs-p">
          Header Font Family and Body Font Family are both Manrope. Weights: Regular, Medium, SemiBold and Bold.
        </p>
        <TypSpecimen
          glyphs="Aa"
          name="Manrope"
          lines={['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz 0123456789']}
        />
      </section>

      <section className="docs-section" aria-labelledby="headings">
        <h2 id="headings" className="docs-h2">Headings</h2>
        <p className="docs-p">
          Six levels, each in Bold, Semibold and Medium. Semibold is the default for page and section titles.
        </p>
        {headings.map((s) => (
          <TypRow key={s.name} style={s} text={HEADING_SAMPLE} />
        ))}
      </section>

      <section className="docs-section" aria-labelledby="body">
        <h2 id="body" className="docs-h2">Body</h2>
        <p className="docs-p">
          Sizes 18 to 12, in Regular, Medium and Semibold, plus Paragraph (looser line height) and Capitalized (labels).
        </p>
        {body.map((s) => (
          <TypRow key={s.name} style={s} text={BODY_SAMPLE} />
        ))}
      </section>

      <section className="docs-section" aria-labelledby="responsive-sizes">
        <h2 id="responsive-sizes" className="docs-h2">Responsive sizes</h2>
        <p className="docs-p">Heading sizes come from the Device variables, so they shrink on smaller screens.</p>
        <TypSizeTable
          label="Heading sizes and line heights per device"
          head={['Style', 'Desktop FHD / Desktop / Tablet / Mobile', 'Line height']}
          rows={responsive}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
