import wordmark from '../../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../../assets/matrstudio-wordmark-light.svg'
import { ThemedImg } from '../../components/ThemedImg'
import type { BrandEmailContent } from './brandPreviewData'
import './BrandEmailPreview.css'

/**
 * Receipt-card transactional email (Figma "Brand / Email"). Every measurement is in "units" (u) of the reference
 * 562.814px design, so the whole email scales down with its container and follows the active theme.
 */
export function BrandEmailPreview({ email }: { email: BrandEmailContent }) {
  return (
    <div className="bem" style={{ maxWidth: email.width }} role="img" aria-label={`${email.headline} email preview`}>
      <div className="bem__frame" aria-hidden="true">
        <ThemedImg className="bem__wordmark" dark={wordmark} light={wordmarkLight} alt="" />
        <div className="bem__card">
          <span className="bem__tag">
            <span className="bem__dot" />
            <span className="bem__tag-label">{email.tag}</span>
          </span>
          <p className="bem__headline">{email.headline}</p>
          <p className="bem__body">{email.body}</p>
          <span className="bem__button">{email.button}</span>
          <p className="bem__fallback">{email.fallback}</p>
          <span className="bem__divider" />
          <div className="bem__signoff">
            <span className="bem__signoff-line">Keep learning,</span>
            <span className="bem__signoff-name">The Matr Studio team</span>
          </div>
        </div>
        <p className="bem__legal">You are getting this email because you have an account or joined the waitlist at matrstudio.com. © Matr Studio</p>
      </div>
    </div>
  )
}
