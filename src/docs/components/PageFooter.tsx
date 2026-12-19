import { Link } from '../../components/Link'
import chevronRight from '../../assets/docs/chevron-right.svg'
import type { DocsPageMeta } from '../nav'
import { MaskIcon } from './Icon'
import './PageFooter.css'

interface PageFooterProps {
  prev?: DocsPageMeta
  next?: DocsPageMeta
  updated?: string
}

/** End of every docs page (Figma "Page footer" + "Docs / Pager"): last-updated date and previous / next cards. */
export function PageFooter({ prev, next, updated = '23 Nov 2026' }: PageFooterProps) {
  return (
    <footer className="docs-footer">
      <div className="docs-footer__row">
        {prev ? (
          <Link to={prev.path} className="docs-pager docs-pager--prev" rel="prev">
            <span className="docs-pager__icon docs-pager__icon--prev">
              <MaskIcon src={chevronRight} size={18} />
            </span>
            <span className="docs-pager__text">
              <span className="docs-pager__hint">Previous</span>
              <span className="docs-pager__title">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <p className="docs-footer__updated">Last updated {updated}</p>
        )}
        {next && (
          <Link to={next.path} className="docs-pager docs-pager--next" rel="next">
            <span className="docs-pager__text">
              <span className="docs-pager__hint">Next</span>
              <span className="docs-pager__title">{next.title}</span>
            </span>
            <span className="docs-pager__icon">
              <MaskIcon src={chevronRight} size={18} />
            </span>
          </Link>
        )}
      </div>
      {prev && <p className="docs-footer__updated">Last updated {updated}</p>}
    </footer>
  )
}
