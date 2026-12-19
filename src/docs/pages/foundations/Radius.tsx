import type { CSSProperties } from 'react'
import { PageFooter } from '../../components/PageFooter'
import { SreTable } from '../../components/SreTable'
import type { SreRow } from '../../components/SreTable'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Radius.css'

interface RadiusToken {
  /** Token suffix as named in Figma: "rounded - xs" -> xs, "rounded - [10px]" -> [10px]. */
  name: string
  /** Default-mode value in px; null means the "full" (pill) radius. */
  px: number | null
  /** Values per mode: Default / Flat / Rounded / Fun. */
  modes: string
}

// 13 corner radius variables with four modes (Figma frame 48:5571, "Scale" and "Modes").
const tokens: RadiusToken[] = [
  { name: 'none', px: 0, modes: '0 / 0 / full / 0' },
  { name: 'xs', px: 2, modes: '2 / 0 / full / 4' },
  { name: 'sm', px: 4, modes: '4 / 0 / full / 6' },
  { name: 'md', px: 6, modes: '6 / 0 / full / 8' },
  { name: 'lg', px: 8, modes: '8 / 0 / full / 10' },
  { name: '[10px]', px: 10, modes: '10 / 0 / full / 12' },
  { name: 'xl', px: 12, modes: '12 / 0 / full / 16' },
  { name: '2xl', px: 16, modes: '16 / 0 / full / 16' },
  { name: '[20px]', px: 20, modes: '20 / 0 / full / 20' },
  { name: '3xl', px: 24, modes: '24 / 0 / full / 24' },
  { name: '[32px]', px: 32, modes: '32 / 0 / full / 32' },
  { name: '[40px]', px: 40, modes: '40 / 0 / full / 40' },
  { name: 'full', px: null, modes: 'full / 0 / full / full' },
]

const rows: SreRow[] = tokens.map((t) => ({
  code: t.name,
  copy: `rounded - ${t.name}`,
  cells: [t.modes, t.px === null ? 'full' : String(t.px)],
}))

/** Docs page: Foundations / Radius (Figma frame 48:5571). */
export default function Radius() {
  const page = findPage(DOCS.radius)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Radius</h1>
        <p className="docs-lede">
          13 corner radius variables with four modes: Default, Flat, Rounded and Fun. Switch the mode on a frame to change the feel of
          a whole screen.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="scale">
        <h2 id="scale" className="docs-h2">Scale</h2>
        <p className="docs-p">Shown in the Default mode.</p>
        <ul className="rad-tiles" aria-label="Radius scale">
          {tokens.map((t) => (
            <li key={t.name} className="rad-tile">
              <span className="rad-tile__box" style={{ '--r': t.px === null ? '9999px' : `${t.px}px` } as CSSProperties} aria-hidden="true" />
              <span className="rad-tile__name">{t.name}</span>
              <span className="rad-tile__value">{t.px === null ? 'full' : `${t.px}px`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="docs-section" aria-labelledby="modes">
        <h2 id="modes" className="docs-h2">Modes</h2>
        <p className="docs-p">Each token has a value per mode. Default is what Matr Studio ships with.</p>
        <SreTable label="Radius values per mode" head={['Token', 'Default / Flat / Rounded / Fun', 'Default']} rows={rows} />
      </section>

      {page && <PageFooter {...neighbours(page)} />}
    </div>
  )
}
