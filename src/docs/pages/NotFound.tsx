import { Link } from '../../components/Link'
import { DOCS } from '../paths'
import './DocsPage.css'

/** Unknown /docs/... URL, rendered inside the docs shell. */
export default function NotFound() {
  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">404</p>
        <h1 className="docs-h1">Page not found</h1>
        <p className="docs-lede">We couldn’t find that page. It may have moved, or the link may be mistyped.</p>
      </header>
      <div className="docs-soon">
        <Link to={DOCS.introduction} className="docs-soon__link">
          Back to the introduction
        </Link>
      </div>
    </div>
  )
}
