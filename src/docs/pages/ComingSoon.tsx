import { Link } from '../../components/Link'
import { PageFooter } from '../components/PageFooter'
import { neighbours, sectionLabel } from '../nav'
import type { DocsPageMeta } from '../nav'
import { DOCS } from '../paths'
import './DocsPage.css'

/** Shown inside the docs shell for pages that are in the sidebar but not written yet. */
export default function ComingSoon({ page }: { page: DocsPageMeta }) {
  const { prev, next } = neighbours(page)
  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">{sectionLabel(page.section)}</p>
        <h1 className="docs-h1">{page.title}</h1>
        <p className="docs-lede">This page is being written and will be added to the docs soon.</p>
      </header>
      <div className="docs-soon">
        <p className="docs-soon__title">Coming soon</p>
        <p className="docs-p">
          The {page.title} documentation is part of the {page.group} group. Until it lands you can read the introduction to see
          how the system fits together.
        </p>
        <Link to={DOCS.introduction} className="docs-soon__link">
          Read the introduction
        </Link>
      </div>
      <PageFooter prev={prev} next={next} />
    </div>
  )
}
