import { Button } from '../components/Button'
import wordmark from '../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../assets/matrstudio-wordmark-light.svg'
import figmaDark from '../assets/icons/figma-dark.svg'
import figmaDarkLight from '../assets/icons/figma-dark-light.svg'
import { ThemedImg } from '../components/ThemedImg'
import './Nav.css'
import { Link } from '../components/Link'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'

const links = [
  { label: 'Foundations', to: DOCS.foundations },
  { label: 'Components', to: DOCS.components },
  { label: 'Patterns', to: DOCS.patterns },
  { label: 'Docs', to: DOCS.introduction },
  { label: 'Changelog', to: DOCS.changelog },
]

export function Nav() {
  return (
    <header className="nav">
      <div className="nav__pill">
        <Link to="/" aria-label="Matr Studio home">
          <ThemedImg dark={wordmark} light={wordmarkLight} alt="matrstudio." width={123.381} height={19.5} />
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.label} to={l.to} className="nav__link">{l.label}</Link>
          ))}
          <Button variant="strong" size="md" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight}>Get the Figma file</Button>
        </nav>
      </div>
    </header>
  )
}
