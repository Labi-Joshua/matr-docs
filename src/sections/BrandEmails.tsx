import { ThemedImg } from '../components/ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import { FeatureRow } from './FeatureRow'
import wordmarkLg from '../assets/brand/wordmark-lg.svg'
import wordmarkLgLight from '../assets/brand/wordmark-lg-light.svg'
import wordmarkSm from '../assets/brand/wordmark-sm.svg'
import wordmarkSmLight from '../assets/brand/wordmark-sm-light.svg'
import dividerLg from '../assets/brand/divider-lg.svg'
import dividerLgLight from '../assets/brand/divider-lg-light.svg'
import dividerSm from '../assets/brand/divider-sm.svg'
import dividerSmLight from '../assets/brand/divider-sm-light.svg'
import './BrandEmails.css'
import { DOCS } from '../docs/paths'

interface EmailProps {
  size: 'lg' | 'sm'
  wordmark: [string, string]
  divider: [string, string]
  tag: string
  headline: string
  body: string
  button: string
  link: string
}

function Email({ size, wordmark, divider, tag, headline, body, button, link }: EmailProps) {
  // Figma keeps the small email on the dark palette in light mode too.
  const pinned = size === "sm"
  const [ref, inView] = useInView<HTMLDivElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <div ref={ref} className={`email email--${size}${playing ? ' is-playing' : ''}`}>
      <ThemedImg className="email__wordmark" dark={wordmark[0]} light={pinned ? wordmark[0] : wordmark[1]} alt="matrstudio." />
      <div className="email__card">
        <span className="email__tag"><i />{tag}</span>
        <p className="email__headline">{headline}</p>
        <p className="email__body">{body}</p>
        <span className="email__btn">{button}</span>
        <p className="email__link">{link}</p>
        <ThemedImg className="email__divider" dark={divider[0]} light={pinned ? divider[0] : divider[1]} alt="" />
        <div className="email__sign">
          <span>Keep learning,</span>
          <b>The Matr Studio team</b>
        </div>
      </div>
      <p className="email__legal">
        You are getting this email because you have an account or joined the waitlist at matrstudio.com. © Matr Studio
      </p>
    </div>
  )
}

export function BrandEmails() {
  return (
    <FeatureRow
      className="brand"
      title="The perfect starting point for every email and share card."
      body="Confirm, reset, invite and celebrate in one receipt-card layout, plus Open Graph cards for achievements and new paths, all on-brand by default."
      bullets={[
        { value: '4', label: 'transactional emails, links not codes' },
        { value: '2', label: 'share card types at 1200 × 630' },
        { value: '4', label: 'app icon sizes, locked to light mode' },
      ]}
      cta="See brand pieces"
      ctaHref={DOCS.brand}
      visual={
        <>
          <Email
            size="lg" wordmark={[wordmarkLg, wordmarkLgLight]} divider={[dividerLg, dividerLgLight]} tag="Path completed"
            headline="You finished UI/UX Design Foundations"
            body="Twelve lessons done. Share your achievement or pick your next path from the Library."
            button="View my achievement"
            link="Button not working? Paste this link into your browser: https://matrstudio.com/ada/ui-ux-design-foundations"
          />
          <Email
            size="sm" wordmark={[wordmarkSm, wordmarkSmLight]} divider={[dividerSm, dividerSmLight]} tag="Confirm email"
            headline="Confirm your email"
            body="Hi Ada, tap the button below to confirm your email and finish setting up your Matr Studio account."
            button="Confirm email"
            link="Button not working? Paste this link into your browser: https://matrstudio.com/confirm/8f2c…"
          />
        </>
      }
    />
  )
}
