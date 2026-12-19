import { useEffect, useRef, useState } from 'react'
import { Link } from '../../components/Link'
import { ThemedImg } from '../../components/ThemedImg'
import { usePath } from '../../router'
import { setTheme, useTheme } from '../../theme'
import wordmark from '../../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../../assets/matrstudio-wordmark-light.svg'
import searchIcon from '../../assets/docs/search.svg'
import figmaIcon from '../../assets/docs/figma-file.svg'
import { docsSections } from '../nav'
import { DOCS, FIGMA_FILE_URL } from '../paths'
import type { DocsSection } from '../paths'
import { recordVisit } from '../search'
import { SearchDialog } from './SearchDialog'
import { CloseIcon, MaskIcon, MenuIcon, MoonIcon, SunIcon } from './Icon'
import './DocsHeader.css'

interface DocsHeaderProps {
  /** Section of the page being viewed, highlighted in the tab bar. */
  section?: DocsSection
  menuOpen: boolean
  onMenuToggle: () => void
}

/** Docs top bar (Figma "Docs / Header"): wordmark, section tabs, search, theme, Figma file and version. */
export function DocsHeader({ section, menuOpen, onMenuToggle }: DocsHeaderProps) {
  const theme = useTheme()
  const searchRef = useRef<HTMLButtonElement>(null)
  const path = usePath()
  const [searchOpen, setSearchOpen] = useState(false)

  // Remember visited pages for the search dialog's "Recent" list.
  useEffect(() => recordVisit(path), [path])

  // ⌘K / Ctrl+K toggles the search dialog anywhere in the docs; "/" opens it when you are not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((open) => !open)
      } else if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const el = e.target as HTMLElement | null
        const typing = !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
        if (!typing) {
          e.preventDefault()
          setSearchOpen(true)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="docs-header">
      <div className="docs-header__pill">
        <div className="docs-header__left">
          <Link to="/" className="docs-header__brand" aria-label="Matr Studio home">
            <ThemedImg dark={wordmark} light={wordmarkLight} alt="matrstudio." width={123.381} height={19.5} />
          </Link>
          <span className="docs-header__badge">Docs</span>
          <nav className="docs-header__tabs" aria-label="Docs sections">
            {docsSections.map((s) => (
              <Link
                key={s.section}
                to={s.path}
                className={`docs-header__tab${s.section === section ? ' is-active' : ''}`}
                aria-current={s.section === section ? 'true' : undefined}
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="docs-header__right">
          <button
            ref={searchRef}
            type="button"
            className="docs-header__search"
            aria-label="Search docs (⌘K)"
            aria-haspopup="dialog"
            onClick={() => setSearchOpen(true)}
          >
            <MaskIcon src={searchIcon} size={18} />
            <span className="docs-header__search-label">Search docs</span>
            <kbd className="docs-header__kbd">⌘K</kbd>
          </button>
          <button
            type="button"
            className="docs-header__icon-btn"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            className="docs-header__icon-btn docs-header__figma"
            href={FIGMA_FILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the Figma file"
          >
            <MaskIcon src={figmaIcon} size={20} />
          </a>
          <Link to={DOCS.changelog} className="docs-header__version" aria-label="Version 0.5, open the changelog">
            v0.5
          </Link>
          <button
            type="button"
            className="docs-header__icon-btn docs-header__menu"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="docs-sidebar"
            onClick={onMenuToggle}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} fallbackFocusRef={searchRef} />
    </header>
  )
}
