import { LgFramePreview } from '../../components/LgFramePreview'
import type { LgFrame } from '../../components/LgFramePreview'
import { LgPropTable } from '../../components/LgPropTable'
import type { LgPropRow } from '../../components/LgPropTable'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './LayoutGrid.css'

const breakpoints: LgPropRow[] = [
  {
    name: 'Desktop Large',
    description: 'High-resolution and widescreen monitors. Uses the full width for rich layouts and extra side panels.',
    value: '1920 × 1024',
  },
  { name: 'Desktop', description: 'Laptops and typical monitors. Multi-column layouts with balanced whitespace.', value: '1440 × 1024' },
  { name: 'Tablet', description: 'Tablets in portrait or small landscape. Vertical flow with some horizontal grouping.', value: '768 × 1024' },
  {
    name: 'Mobile',
    description: 'Phones. Readable, thumb-friendly spacing. Matr Studio mobile web uses full screens, not drawers.',
    value: '430 × 932',
  },
]

// Preview box sizes are the ones drawn in Figma (48:7256, 48:7261, 48:7265, 48:7269).
const frames: LgFrame[] = [
  { label: 'Desktop Large', width: 1920, height: 1024, previewWidth: 260, previewHeight: 138.667 },
  { label: 'Desktop', width: 1440, height: 1024, previewWidth: 200, previewHeight: 142.222 },
  { label: 'Tablet', width: 768, height: 1024, previewWidth: 110, previewHeight: 146.667 },
  { label: 'Mobile', width: 430, height: 932, previewWidth: 70, previewHeight: 151.721 },
]

/** Docs page: Foundations / Layout & Grid (Figma frame 48:6882). */
export default function LayoutGrid() {
  const page = findPage(DOCS.layoutGrid)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Layout &amp; Grid</h1>
        <p className="docs-lede">
          Four breakpoints with matching frame components. Frame width, height and margin are Device variables.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="breakpoints">
        <h2 id="breakpoints" className="docs-h2">Breakpoints</h2>
        <LgPropTable label="Breakpoints" columns={['Breakpoint', 'When to use it', 'Frame']} rows={breakpoints} />
      </section>

      <section className="docs-section" aria-labelledby="frames">
        <h2 id="frames" className="docs-h2">Frames</h2>
        <p className="docs-p">Start every screen from one of these frame components so the grid and margins are already set.</p>
        <LgFramePreview frames={frames} />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
