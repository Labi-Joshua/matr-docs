import { Button } from '../components/Button'
import figmaDark from '../assets/icons/figma-dark.svg'
import figmaDarkLight from '../assets/icons/figma-dark-light.svg'
import desk from '../assets/landing/why/desk-art.svg'
import box from '../assets/landing/why/box-art.svg'
import { FIGMA_FILE_URL } from '../docs/paths'
import './Why.css'

// "Calm design ships." closing CTA card (Figma 193:19019 dark / 146:6230 light / 195:10455 mobile).
// The two illustrations are decorative; they overhang the card edges and are clipped by it.
export function Why() {
  return (
    <section className="lp-why">
      <div className="lp-why__card">
        <h2 className="lp-why__title">
          <span>Calm design ships.</span> <span>Let’s get yours there.</span>
        </h2>
        <p className="lp-why__sub">
          Clear, consistent design doesn’t just look good. It helps people learn, and it earns trust faster.
        </p>
        <Button variant="strong" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight}>
          Get the Figma file
        </Button>
        <img className="lp-why__art lp-why__art--desk" src={desk} alt="" width={440} height={440} loading="lazy" decoding="async" />
        <img className="lp-why__art lp-why__art--box" src={box} alt="" width={440} height={440} loading="lazy" decoding="async" />
      </div>
    </section>
  )
}
