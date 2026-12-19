import { Button } from '../components/Button'
import wordmark from '../assets/footer/wordmark.svg'
import wordmarkLarge from '../assets/footer/wordmark-large.svg'
import wordmarkLight from '../assets/footer/wordmark-light.svg'
import wordmarkLargeLight from '../assets/footer/wordmark-large-light.svg'
import sunLight from '../assets/footer/sun-light.svg'
import moonLight from '../assets/footer/moon-light.svg'
import { ThemedImg } from '../components/ThemedImg'
import sun from '../assets/footer/sun.svg'
import moon from '../assets/footer/moon.svg'
import { setTheme, useTheme } from '../theme'
import './Footer.css'
import { Link } from '../components/Link'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'

// TODO: 'Our mission', 'Help centre' and 'Privacy Policy' have no destination yet; they stay as '#' placeholders.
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
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <Link to="/" aria-label="Matr Studio home">
            <ThemedImg dark={wordmark} light={wordmarkLight} alt="Matr Studio" width={123} height={20} />
          </Link>
          <p className="footer__blurb">
            The design system behind Matr Studio, a home for designers and developers to learn and scale.
          </p>
          <div className="footer__theme">
            <ThemedImg dark={sun} light={sunLight} width={18} height={18} />
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Dark mode"
              className="footer__switch"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            />
            <ThemedImg dark={moon} light={moonLight} width={18} height={18} />
          </div>
        </div>
        {columns.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <p className="footer__heading">{col.title}</p>
            {col.links.map((l) => (
              l.to === '#' ? (
                <a key={l.label} className="footer__link" href="#">{l.label}</a>
              ) : (
                <Link key={l.label} className="footer__link" to={l.to}>{l.label}</Link>
              )
            ))}
          </nav>
        ))}
      </div>
      <div className="footer__hero" aria-hidden="true">
        <ThemedImg dark={wordmarkLarge} light={wordmarkLargeLight} />
      </div>
      <div className="footer__bottom">
        <div className="footer__bottom-inner container">
          <p className="footer__copy">Copyright © 2026 Matr Studio. All rights reserved.</p>
          <div className="footer__request">
            <span className="footer__gap">Spotted a gap?</span>
            {/* TODO: no destination for component requests yet. */}
            <Button variant="secondary" size="sm">Request a component</Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
