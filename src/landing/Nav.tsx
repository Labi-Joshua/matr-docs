import { useEffect, useState, type CSSProperties } from 'react'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { ThemedImg } from '../components/ThemedImg'
import { usePath } from '../router'
import { setTheme, useTheme } from '../theme'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'
import wordmark from '../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../assets/matrstudio-wordmark-light.svg'
import figmaDark from '../assets/icons/figma-dark.svg'
import figmaDarkLight from '../assets/icons/figma-dark-light.svg'
import fileText from '../assets/icons/file-text.svg'
import fileTextLight from '../assets/icons/file-text-light.svg'
import moon from '../assets/landing/nav/moon.svg'
import sun from '../assets/landing/nav/sun.svg'
import menu from '../assets/landing/nav/menu.svg'
import close from '../assets/landing/nav/x.svg'
import chevronRight from '../assets/landing/nav/chevron-right.svg'
import './Nav.css'

const links = [
  { label: 'Foundations', to: DOCS.foundations },
  { label: 'Components', to: DOCS.components },
  { label: 'Patterns', to: DOCS.patterns },
  { label: 'Docs', to: DOCS.introduction },
  { label: 'Changelog', to: DOCS.changelog },
]
// The full-screen phone menu also lists Templates (Figma "Mobile menu · Open").
const menuLinks = [
  links[0],
  links[1],
  links[2],
  { label: 'Templates', to: DOCS.templates },
  links[3],
  links[4],
]

/** Icon drawn from an SVG file but coloured by `currentColor`, so one asset serves both themes. */
function MaskIcon({ src, size }: { src: string; size: number }) {
  const style = { width: size, height: size, '--mask': `url("${src}")` } as CSSProperties
  return <span className="lnav__icon" style={style} aria-hidden="true" />
}

export function Nav() {
  const theme = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // Any navigation (menu links, docs CTA) closes the phone menu.
  const path = usePath()
  const [seenPath, setSeenPath] = useState(path)
  if (path !== seenPath) {
    setSeenPath(path)
    setOpen(false)
  }
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  // At the very top the bar is bare (as in Figma); once the page moves it turns into the translucent pill.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Full-screen menu: lock page scroll, Esc closes, and it closes itself if the window grows to desktop width.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1001px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const themeLabel = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`

  return (
    <header className={`lnav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="lnav__pill">
        <Link to="/" className="lnav__logo" aria-label="Matr Studio home">
          <ThemedImg dark={wordmark} light={wordmarkLight} alt="matrstudio." width={123.381} height={19.5} />
        </Link>

        <nav className="lnav__right" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.label} to={l.to} className="lnav__link">{l.label}</Link>
          ))}
          <button type="button" className="lnav__round" onClick={toggleTheme} aria-label={themeLabel}>
            <MaskIcon src={moon} size={20} />
          </button>
          <Button variant="strong" size="lg" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight}>
            Get the Figma file
          </Button>
        </nav>

        <div className="lnav__mobile">
          <button type="button" className="lnav__round lnav__round--lg" onClick={toggleTheme} aria-label={themeLabel}>
            <MaskIcon src={moon} size={20} />
          </button>
          <button
            type="button"
            className="lnav__round lnav__round--lg"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="lnav-menu"
          >
            <MaskIcon src={menu} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div id="lnav-menu" className="lnav-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="lnav-menu__bar">
            <Link to="/" aria-label="Matr Studio home" onClick={() => setOpen(false)}>
              <ThemedImg dark={wordmark} light={wordmarkLight} alt="matrstudio." width={94.909} height={15} />
            </Link>
            <button type="button" className="lnav__round lnav__round--lg" onClick={() => setOpen(false)} aria-label="Close menu">
              <MaskIcon src={close} size={22} />
            </button>
          </div>
          <nav className="lnav-menu__links" aria-label="Menu">
            {menuLinks.map((l) => (
              <Link key={l.label} to={l.to} className="lnav-menu__link" onClick={() => setOpen(false)}>
                <span>{l.label}</span>
                <MaskIcon src={chevronRight} size={22} />
              </Link>
            ))}
          </nav>
          <div className="lnav-menu__bottom">
            <Button variant="strong" href={FIGMA_FILE_URL} icon={figmaDark} iconLight={figmaDarkLight} className="lnav-menu__cta">
              Get the Figma file
            </Button>
            <Button variant="secondary" href={DOCS.introduction} icon={fileText} iconLight={fileTextLight} className="lnav-menu__cta lnav-menu__cta--soft">
              Read the docs
            </Button>
            <div className="lnav-menu__appearance">
              <span>Appearance</span>
              <button type="button" className="lnav-switch" onClick={toggleTheme} aria-label={themeLabel} data-theme-state={theme}>
                <MaskIcon src={sun} size={18} />
                <span className="lnav-switch__track"><span className="lnav-switch__knob" /></span>
                <MaskIcon src={moon} size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

