import { useEffect, useRef, useState } from 'react'
import { Link } from '../../components/Link'
import { docsGroups, docsSections } from '../nav'
import './DocsSidebar.css'

interface DocsSidebarProps {
  /** Path of the page being viewed. */
  path: string
  open: boolean
  onNavigate: () => void
}

const STORAGE_KEY = 'matr-docs-collapsed-groups'

function readCollapsed(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : []
    return Array.isArray(parsed) ? parsed.filter((t): t is string => typeof t === 'string') : []
  } catch {
    return []
  }
}

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** Left navigation (Figma "Docs / Sidebar", 280px): grouped page links with an active state and 'New' badges.
 *  Each group heading has a chevron that collapses the group (remembered between visits).
 *  Sticky on desktop, a slide-in drawer on narrow screens. */
export function DocsSidebar({ path, open, onNavigate }: DocsSidebarProps) {
  const navRef = useRef<HTMLElement>(null)
  // The group holding the current page is always open when you arrive on it.
  const groupOf = (p: string) => docsGroups.find((g) => g.pages.some((page) => page.path === p))?.title
  const [collapsed, setCollapsed] = useState<string[]>(() => readCollapsed().filter((t) => t !== groupOf(path)))
  const [seenPath, setSeenPath] = useState(path)
  if (path !== seenPath) {
    // adjust state during render (React's recommended pattern) instead of in an effect
    setSeenPath(path)
    const current = groupOf(path)
    if (current && collapsed.includes(current)) setCollapsed(collapsed.filter((t) => t !== current))
  }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collapsed))
    } catch {
      /* storage unavailable: the state still works for this visit */
    }
  }, [collapsed])

  // Keep the active page visible in the sidebar when navigating (the sidebar itself keeps its scroll position).
  useEffect(() => {
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
  }, [path, open])

  const toggle = (title: string) =>
    setCollapsed((c) => (c.includes(title) ? c.filter((t) => t !== title) : [...c, title]))

  return (
    <>
      <div className={`docs-scrim${open ? ' is-open' : ''}`} onClick={onNavigate} aria-hidden="true" />
      <aside id="docs-sidebar" className={`docs-sidebar${open ? ' is-open' : ''}`}>
        <nav ref={navRef} className="docs-sidebar__nav" aria-label="Documentation">
          {/* Section links, only visible in the drawer (the header tabs are hidden on narrow screens) */}
          <div className="docs-sidebar__mobile-tabs">
            {docsSections.map((s) => (
              <Link key={s.section} to={s.path} className="docs-sidebar__mobile-tab" onClick={onNavigate}>
                {s.label}
              </Link>
            ))}
          </div>
          {docsGroups.map((group) => {
            const isCollapsed = collapsed.includes(group.title)
            const id = `docs-group-${slug(group.title)}`
            return (
              <div key={group.title} className={`docs-sidebar__group${isCollapsed ? ' is-collapsed' : ''}`}>
                <button
                  type="button"
                  className="docs-sidebar__heading"
                  aria-expanded={!isCollapsed}
                  aria-controls={id}
                  onClick={() => toggle(group.title)}
                >
                  <span>{group.title}</span>
                  <svg className="docs-sidebar__chevron" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 5.25 7 8.75l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div id={id} className="docs-sidebar__items" inert={isCollapsed}>
                  <div className="docs-sidebar__items-inner">
                    {group.pages.map((page) => {
                      const active = page.path === path
                      return (
                        <Link
                          key={page.path}
                          to={page.path}
                          className={`docs-sidebar__link${active ? ' is-active' : ''}`}
                          aria-current={active ? 'page' : undefined}
                          onClick={onNavigate}
                        >
                          <span className="docs-sidebar__label">{page.title}</span>
                          {page.isNew && <span className="docs-sidebar__badge">New</span>}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
