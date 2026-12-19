import { Link } from '../../components/Link'
import './BrdBreadcrumb.css'

export type BrdDividerType = 'chevron' | 'dot' | 'slash'
export type BrdLevel = 'level-0' | 'level-1' | 'level-2' | 'level-3' | 'level-4' | 'level-5'

export interface BrdBreadcrumbItem {
  label: string
  /** Where the item links to. Omit for a plain (non-link) item. The last item is always the current page. */
  href?: string
}

interface BrdBreadcrumbProps {
  /** Divider between items. */
  dividerType?: BrdDividerType
  /** How many levels deep the trail is: Home plus N more ("level-1" = Home / Level 1). */
  breadcrumb?: BrdLevel
  /** Custom trail; overrides `breadcrumb`. The last entry is the current page. */
  items?: BrdBreadcrumbItem[]
  className?: string
}

/** Default trail for a level: Home, Level 1 … Level N. */
function trail(level: BrdLevel): BrdBreadcrumbItem[] {
  const depth = Number(level.slice('level-'.length))
  return [{ label: 'Home' }, ...Array.from({ length: depth }, (_, i) => ({ label: `Level ${i + 1}` }))]
}

function Divider({ type }: { type: BrdDividerType }) {
  if (type === 'dot') return <span className="brd__divider brd__divider--dot" aria-hidden="true" />
  if (type === 'slash') return <span className="brd__divider brd__divider--slash" aria-hidden="true">/</span>
  return (
    <svg className="brd__divider brd__divider--chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Navigation trail showing where the visitor is in a multi-page hierarchy (Figma "Breadcrumb" component set:
 * Divider Type × Breadcrumb level). Earlier items are muted links, the last item is the current page.
 */
export function BrdBreadcrumb({ dividerType = 'chevron', breadcrumb = 'level-1', items, className = '' }: BrdBreadcrumbProps) {
  const list = items ?? trail(breadcrumb)
  return (
    <nav aria-label="Breadcrumb" className={`brd brd--${dividerType} ${className}`}>
      <ol className="brd__list">
        {list.map((item, i) => {
          const current = i === list.length - 1
          return (
            <li key={`${item.label}-${i}`} className="brd__entry">
              {i > 0 && <Divider type={dividerType} />}
              {current ? (
                <span className="brd__item brd__item--current" aria-current="page">{item.label}</span>
              ) : item.href ? (
                <Link to={item.href} className="brd__item brd__item--link">{item.label}</Link>
              ) : (
                <span className="brd__item brd__item--muted">{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
