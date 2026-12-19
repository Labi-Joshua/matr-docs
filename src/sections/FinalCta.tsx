import { Button } from '../components/Button'
import figmaDark from '../assets/icons/figma-dark.svg'
import figmaDarkLight from '../assets/icons/figma-dark-light.svg'
import fileText from '../assets/icons/file-text.svg'
import fileTextLight from '../assets/icons/file-text-light.svg'
import grid from '../assets/final-cta/grid.svg'
import gridLight from '../assets/final-cta/grid-light.svg'
import { ThemedImg } from '../components/ThemedImg'
import './FinalCta.css'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'

export function FinalCta() {
  return (
    <section className="cta">
      <ThemedImg className="cta__grid" dark={grid} light={gridLight} aria-hidden="true" />
      <div className="cta__inner container">
        <h2 className="cta__title">Take your screens from zero to done with Matr Studio</h2>
        <p className="cta__sub">Foundations, components, patterns and docs in one free Figma file.</p>
        <div className="cta__actions">
          <Button variant="strong" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight}>Preview on Figma</Button>
          <Button variant="secondary" href={DOCS.introduction} icon={fileText} iconLight={fileTextLight}>Read the docs</Button>
        </div>
      </div>
    </section>
  )
}
