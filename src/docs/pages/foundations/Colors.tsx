import type { ReactNode } from 'react'
import { ColDownload } from '../../components/ColDownload'
import { ColSwatch } from '../../components/ColSwatch'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Colors.css'
import { background, border, modePairs, modeSwatchNames, primary, primitiveFamilies, states, text, utility } from './colors.data'
import type { ColorToken } from './colors.data'

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section className="docs-section" aria-labelledby={id}>
      <h2 id={id} className="docs-h2">{title}</h2>
      <p className="docs-p">{intro}</p>
      {children}
    </section>
  )
}

function Swatches({ tokens, width }: { tokens: ColorToken[]; width?: number }) {
  return (
    <div className="col-swatches">
      {tokens.map((token) => (
        <ColSwatch key={token.variable} token={token} width={width} />
      ))}
    </div>
  )
}

/** One mode card of the "Light and dark" comparison. Fixed colours: it shows that mode regardless of the site theme. */
function ModeCard({ mode, title }: { mode: 'light' | 'dark'; title: string }) {
  const m = modePairs[mode]
  return (
    <div className="col-mode" style={{ background: m.surface, borderColor: m.border }} role="img" aria-label={`${title}: ${modeSwatchNames.join(', ')}`}>
      <p className="col-mode__title" style={{ color: m.label }}>{title}</p>
      <div className="col-mode__row">
        {m.swatches.map((value, i) => (
          <span key={modeSwatchNames[i]} className="col-mode__swatch" style={{ background: value, borderColor: m.border }} />
        ))}
      </div>
    </div>
  )
}

/** Docs page: Foundations / Colors (Figma frame 45:3760). */
export default function Colors() {
  const page = findPage(DOCS.colors)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Colors</h1>
        <p className="docs-lede">
          Every colour in Matr Studio is a theme variable with a light and a dark value. Use the role tokens below in designs;
          primitives exist only to feed them.
        </p>
        <ColDownload />
      </header>

      <Section
        id="primary"
        title="Primary"
        intro="The orange brand colour and its interaction steps. Use primary/key for the main accent; buttons use the dark Neutral Strong style."
      >
        <Swatches tokens={primary} />
      </Section>

      <Section id="background" title="Background" intro="Page and surface fills, from the base page colour to deeper panel fills.">
        <Swatches tokens={background} />
      </Section>

      <Section id="text" title="Text" intro="Body text, supporting text and text on dark surfaces.">
        <Swatches tokens={text} />
      </Section>

      <Section id="border" title="Border" intro="Hairlines and dividers. Use border soft for cards and border for inputs and dashed dividers.">
        <Swatches tokens={border} />
      </Section>

      <Section
        id="states"
        title="States"
        intro="Success, info, error and warning, each with key, accent, hover, text, focus and border steps."
      >
        <Swatches tokens={states} />
      </Section>

      <Section
        id="utility-colours"
        title="Utility colours"
        intro="Eighteen utility colours, each with key, accent, focus, border, hover and text steps. Used for path covers, badges, charts and avatars."
      >
        <Swatches tokens={utility} width={72} />
      </Section>

      <Section
        id="light-and-dark"
        title="Light and dark"
        intro="Set the theme mode on any frame and every token switches. The same tokens, side by side:"
      >
        <div className="col-modes">
          <ModeCard mode="light" title="Light mode" />
          <ModeCard mode="dark" title="Dark mode" />
        </div>
      </Section>

      <Section
        id="primitives"
        title="Primitives"
        intro="Raw colour ramps that the role tokens point to. Don’t use them directly in designs."
      >
        <ul className="col-families">
          {primitiveFamilies.map((name) => (
            <li key={name} className="col-family">{name}</li>
          ))}
        </ul>
      </Section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
