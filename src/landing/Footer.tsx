import wordmark from '../assets/footer/wordmark.svg'
import sun from '../assets/footer/sun.svg'
import moon from '../assets/footer/moon.svg'
import crowdSvg from '../assets/landing/footer/crowd-art.svg?raw'
import { useInView } from '../hooks/useInView'
import { Link } from '../components/Link'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'
import { setTheme, useTheme } from '../theme'
import './Footer.css'

// Footer (Figma 193:19450 dark / 146:6608 light / 195:10886 mobile). The footer stays dark in both themes
// (data-theme="dark" pins the tokens), only the toggle reflects the page theme.
// TODO: 'Our mission', 'Help centre', 'Privacy Policy' and 'Request a component' have no destination yet; they stay '#' placeholders.
const columns = [
  {
    title: 'Design system',
    links: [
      { label: 'Documentation', to: DOCS.introduction },
      { label: 'Figma file', to: FIGMA_FILE_URL },
      { label: 'Changelog', to: DOCS.changelog },
      { label: 'Naming conventions', to: DOCS.namingConventions },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Foundations', to: DOCS.foundations },
      { label: 'Components', to: DOCS.components },
      { label: 'Patterns', to: DOCS.patterns },
      { label: 'Templates', to: DOCS.templates },
    ],
  },
  {
    title: 'Matr Studio',
    links: [
      { label: 'matrstudio.com', to: 'https://matrstudio.com' },
      { label: 'Our mission', to: '#' },
      { label: 'Help centre', to: '#' },
      { label: 'Privacy Policy', to: '#' },
    ],
  },
]

export function Footer() {
  const theme = useTheme()
  const [crowdRef, crowdInView] = useInView<HTMLDivElement>(0.1)
  return (
    <footer className="lp-foot" data-theme="dark">
      <div className="lp-foot__top">
        <div className="lp-foot__brand">
          <Link to="/" aria-label="Matr Studio home">
            <img src={wordmark} alt="Matr Studio" width={123} height={20} />
          </Link>
        </div>
        <div className="lp-foot__links">
          {columns.map((col) => (
            <nav key={col.title} className="lp-foot__col" aria-label={col.title}>
              <p className="lp-foot__heading">{col.title}</p>
              {col.links.map((l) =>
                l.to === '#' ? (
                  <a key={l.label} className="lp-foot__link" href="#">{l.label}</a>
                ) : (
                  <Link key={l.label} className="lp-foot__link" to={l.to}>{l.label}</Link>
                ),
              )}
            </nav>
          ))}
        </div>
      </div>

      <div className="lp-foot__bottom">
        <p className="lp-foot__copy">Copyright © 2026 Matr Studio. All rights reserved.</p>
        <div className="lp-foot__request">
          <span className="lp-foot__gap">Spotted a gap?</span>
          <a className="lp-foot__req-btn" href="#">Request a component</a>
        </div>
        <div className="lp-foot__theme">
          <img src={sun} alt="" width={18} height={18} />
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Dark mode"
            className="lp-foot__switch"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          />
          <img src={moon} alt="" width={18} height={18} />
        </div>
      </div>

      {/* Inline so each person can move on their own (see Footer.css); the SVG is a trusted local asset. */}
      <div
        ref={crowdRef}
        className={`lp-foot__crowd${crowdInView ? ' is-playing' : ''}`}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: crowdSvg }}
      />
    </footer>
  )
}
