import type { CSSProperties } from 'react'
import { Button } from '../components/Button'
import { ThemedImg } from '../components/ThemedImg'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'
import figmaDark from '../assets/icons/figma-dark.svg'
import figmaDarkLight from '../assets/icons/figma-dark-light.svg'
import fileText from '../assets/icons/file-text.svg'
import fileTextLight from '../assets/icons/file-text-light.svg'
import stackDark from '../assets/landing/hero/chip-stack-dark.svg'
import stackLight from '../assets/landing/hero/chip-stack-light.svg'
import penDark from '../assets/landing/hero/chip-pen-dark.svg'
import penLight from '../assets/landing/hero/chip-pen-light.svg'
import swatchDark from '../assets/landing/hero/chip-swatch-dark.svg'
import swatchLight from '../assets/landing/hero/chip-swatch-light.svg'
import './Hero.css'

/** One beat of the title entrance: words and chips animate in reading order, --i sets the stagger. */
const beat = (i: number) => ({ '--i': i }) as CSSProperties


// Figma "Hero" 193:18292 (dark) / 146:5728 (light); phones 195:9728. The three inline chips are the spot
// illustrations from the design, exported per theme (the pen chip flips from near-black to charcoal, etc.).
export function Hero() {
  return (
    <section className="lhero">
      <div className="lhero__copy">
        <h1 className="lhero__headline">
          <span className="lhero__line">
            <span className="lhero__word" style={beat(0)}>A calm</span>
            <ThemedImg className="lhero__chip lhero__chip--stack" style={beat(1)} dark={stackDark} light={stackLight} />
            <span className="lhero__word" style={beat(2)}>design system</span>
          </span>
          <span className="lhero__line">
            <span className="lhero__word" style={beat(3)}>for teams</span>
            <ThemedImg className="lhero__chip lhero__chip--pen" style={beat(4)} dark={penDark} light={penLight} />
            <span className="lhero__word" style={beat(5)}>that ship</span>
          </span>
          <span className="lhero__line">
            <span className="lhero__word" style={beat(6)}>Matr</span>
            <ThemedImg className="lhero__chip lhero__chip--swatch" style={beat(7)} dark={swatchDark} light={swatchLight} />
            <span className="lhero__word" style={beat(8)}>Studio.</span>
          </span>
        </h1>
        <p className="lhero__sub">
          <span>The design system behind every Matr Studio screen.</span>{' '}
          <span>Tokens, components, patterns and templates, in one Figma file.</span>
        </p>
        <div className="lhero__ctas">
          <Button variant="strong" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight}>Get the Figma file</Button>
          <Button variant="secondary" href={DOCS.introduction} icon={fileText} iconLight={fileTextLight} className="lhero__soft">Read the docs</Button>
        </div>
      </div>
    </section>
  )
}
