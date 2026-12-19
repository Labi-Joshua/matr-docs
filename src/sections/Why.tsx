import { Button } from '../components/Button'
import figmaDark from '../assets/icons/figma-dark.svg'
import figmaDarkLight from '../assets/icons/figma-dark-light.svg'
import grid from '../assets/why/grid.svg'
import './Why.css'
import { FIGMA_FILE_URL } from '../docs/paths'

export function Why() {
  return (
    <section className="why">
      <img loading="lazy" decoding="async" className="why__grid" src={grid} alt="" aria-hidden="true" />
      <div className="why__inner container">
        <h2 className="why__title">Calm design ships. Let’s get yours there, fast.</h2>
        <p className="why__sub">
          We’ve seen it again and again: clear, consistent design doesn’t just look good, it helps people learn,
          and it builds trust faster.
        </p>
        <Button variant="strong" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight}>Preview on Figma</Button>
      </div>
    </section>
  )
}
