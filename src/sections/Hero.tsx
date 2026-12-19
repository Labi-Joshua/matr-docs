import { Button } from '../components/Button'
import figmaWhite from '../assets/icons/figma-white.svg'
import fileText from '../assets/icons/file-text.svg'
import arrowRight from '../assets/icons/arrow-right.svg'
import fileTextLight from '../assets/icons/file-text-light.svg'
import arrowRightLight from '../assets/icons/arrow-right-light.svg'
import { ThemedImg } from '../components/ThemedImg'
import './Hero.css'
import { Link } from '../components/Link'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'

// Motion (see Hero.css): on load the pill, headline lines, copy and buttons rise in with a short stagger, the
// v0.5 chip gets a one-off shimmer, and the arrow / buttons react to hover. All of it is off for reduced motion.
export function Hero() {
  return (
    <section className="hero">
      <div className="hero__copy">
        <Link className="hero__announcement" to={DOCS.changelog}>
          <span className="hero__version">v0.5</span>
          <span className="hero__announcement-text">New: Form, Charts and Brand pages</span>
          <ThemedImg className="hero__arrow" dark={arrowRight} light={arrowRightLight} width={14} height={14} />
        </Link>
        <h1 className="hero__headline">
          <span className="hero__line">A calm design system for</span>{' '}
          <span className="hero__line">teams that ship Matr Studio</span>
        </h1>
        <p className="hero__sub">
          No fluff. Just the tokens, components, patterns and templates behind every Matr Studio screen,
          documented so you can skip the busywork and get straight to building.
        </p>
        <div className="hero__ctas">
          <Button variant="primary" href={FIGMA_FILE_URL} icon={figmaWhite}>Preview on Figma</Button>
          <Button variant="secondary" href={DOCS.introduction} icon={fileText} iconLight={fileTextLight}>Read the docs</Button>
        </div>
      </div>
    </section>
  )
}
