import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { DocsSection } from '../paths'
import { DocsHeader } from './DocsHeader'
import { DocsSidebar } from './DocsSidebar'
import { OnThisPage } from './OnThisPage'
import type { TocItem } from './OnThisPage'
import './DocsLayout.css'

interface DocsLayoutProps {
  /** Path of the page being viewed (drives the sidebar's active link). */
  path: string
  section?: DocsSection
  /** Headings listed in "On this page"; leave empty to hide the column. */
  toc?: TocItem[]
  children: ReactNode
}

/** The docs shell: skip link, sticky header, sticky sidebar, the 720px content column and the "On this page" rail. */
export function DocsLayout({ path, section, toc = [], children }: DocsLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  // While the mobile drawer is open: Escape closes it and the page behind it does not scroll.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  return (
    <div className="docs">
      <a className="docs-skip" href="#docs-main">
        Skip to content
      </a>
      <DocsHeader section={section} menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((o) => !o)} />
      <div className="docs-body">
        <DocsSidebar path={path} open={menuOpen} onNavigate={() => setMenuOpen(false)} />
        <main id="docs-main" className="docs-main" tabIndex={-1}>
          <div className={`docs-main__inner${toc.length ? '' : ' docs-main__inner--no-toc'}`}>
            <article className="docs-content">{children}</article>
            {toc.length > 0 && (
              <div className="docs-aside">
                <OnThisPage items={toc} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
