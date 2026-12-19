import { IcoBullets } from '../../components/IcoBullets'
import { PageFooter } from '../../components/PageFooter'
import { ThemedImg } from '../../../components/ThemedImg'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import monogramDark from '../../../assets/docs/foundations/logo/monogram-dark.svg'
import monogramLight from '../../../assets/docs/foundations/logo/monogram-light.svg'
import wordmarkDark from '../../../assets/docs/foundations/logo/wordmark-dark.svg'
import wordmarkLight from '../../../assets/docs/foundations/logo/wordmark-light.svg'
import '../DocsPage.css'
import './Logo.css'

const usage = [
  'Keep clear space around the logo at least the height of the m.',
  'Don’t recolour the letters or the dot, stretch it, or add effects.',
  'The Logo component still has extra brand options from the original kit; Matr Studio only uses the first one.',
]

/** Docs page: Foundations / Logo (Figma frame 47:5435). */
export default function Logo() {
  const page = findPage(DOCS.logo)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Logo</h1>
        <p className="docs-lede">
          The matrstudio wordmark and the m. monogram. Letters use the text colour, so the logo turns white in dark mode; the dot
          stays brand orange.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="wordmark">
        <h2 id="wordmark" className="docs-h2">Wordmark</h2>
        <p className="docs-p">Use the full wordmark on sign-in screens, emails, share cards and the top of the sidebar.</p>
        <div className="logo-preview logo-preview--wordmark">
          <ThemedImg dark={wordmarkDark} light={wordmarkLight} alt="matrstudio. wordmark" width={285} height={45} />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="monogram">
        <h2 id="monogram" className="docs-h2">Monogram</h2>
        <p className="docs-p">Use the m. mark where space is tight: the collapsed sidebar rail, favicons and the app icon.</p>
        <div className="logo-preview logo-preview--monogram">
          <ThemedImg dark={monogramDark} light={monogramLight} alt="m. monogram" width={72} height={33} />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="light-and-dark">
        <h2 id="light-and-dark" className="docs-h2">Light and dark</h2>
        <p className="docs-p">The same logo instance in both theme modes.</p>
        <div className="logo-modes">
          <div className="logo-mode" data-theme="light">
            <img src={wordmarkLight} alt="matrstudio. wordmark in light mode" width={190} height={30} />
            <span className="logo-mode__label">Light mode</span>
          </div>
          <div className="logo-mode" data-theme="dark">
            <img src={wordmarkDark} alt="matrstudio. wordmark in dark mode" width={190} height={30} />
            <span className="logo-mode__label">Dark mode</span>
          </div>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="usage">
        <h2 id="usage" className="docs-h2">Usage</h2>
        <IcoBullets items={usage} />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
