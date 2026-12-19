import { useScrollToHashOnMount } from '../../router'
import { ClRelease } from '../components/ClRelease'
import { PageFooter } from '../components/PageFooter'
import { findPage, neighbours } from '../nav'
import { DOCS } from '../paths'
import { releases } from './changelog.data'
import './DocsPage.css'
import './Changelog.css'

/** Docs page: Getting Started / Changelog (Figma frame 28:3548). Releases render from changelog.data.ts, newest first. */
export default function Changelog() {
  useScrollToHashOnMount() // shared links like /docs/getting-started/changelog#v0-4 land on that version
  const page = findPage(DOCS.changelog)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page cl-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Getting Started</p>
        <h1 className="docs-h1">Changelog</h1>
        <p className="docs-lede">
          What changed in the Matr Studio Design System, newest first. Every release lists what was added, changed and fixed.
        </p>
      </header>

      {releases.map((release) => (
        <ClRelease key={release.id} release={release} />
      ))}

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
