import { LgPropTable } from '../../components/LgPropTable'
import type { LgPropRow } from '../../components/LgPropTable'
import { PageFooter } from '../../components/PageFooter'
import { ThmModeCompare } from '../../components/ThmModeCompare'
import { ThmRadiusModes } from '../../components/ThmRadiusModes'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Theme.css'

const deviceVariables: LgPropRow[] = [
  { name: 'Frame / Width', description: '1440 / 768 / 430 / 1920', value: 'px' },
  { name: 'Frame / Height', description: '1024 / 1024 / 932 / 1024', value: 'px' },
  { name: 'Frame / Margin', description: '20 on every device', value: 'px' },
  { name: 'Font Size / Heading / h1', description: '64 / 48 / 36 / 64', value: 'px' },
  { name: 'Font Size / Heading / h4', description: '32 / 30 / 28 / 32', value: 'px' },
  { name: 'Font Size / Body / 16', description: '16 on every device', value: 'px' },
]

/** Docs page: Foundations / Theme (Figma frame 48:7286). */
export default function Theme() {
  const page = findPage(DOCS.theme)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Theme</h1>
        <p className="docs-lede">
          Three sets of modes shape every screen: colour (light and dark), radius (Default, Flat, Rounded, Fun) and device
          (Desktop FHD, Desktop, Tablet, Mobile).
        </p>
      </header>

      <section className="docs-section" aria-labelledby="colour-modes">
        <h2 id="colour-modes" className="docs-h2">Colour modes</h2>
        <p className="docs-p">
          Light is the default. Set Dark on any frame and everything inside follows, including illustrations and charts.
        </p>
        <ThmModeCompare />
      </section>

      <section className="docs-section" aria-labelledby="radius-modes">
        <h2 id="radius-modes" className="docs-h2">Radius modes</h2>
        <p className="docs-p">The same button and badge in each radius mode.</p>
        <ThmRadiusModes />
      </section>

      <section className="docs-section" aria-labelledby="device-modes">
        <h2 id="device-modes" className="docs-h2">Device modes</h2>
        <p className="docs-p">Device variables set frame size and heading sizes per breakpoint.</p>
        <LgPropTable
          label="Device variables"
          columns={['Variable', 'Desktop FHD / Desktop / Tablet / Mobile', 'Unit']}
          rows={deviceVariables}
          nameWidth={220}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
