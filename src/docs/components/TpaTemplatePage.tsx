import type { ReactNode } from 'react'
import { DocExample, DocSource } from './DocBlocks'
import type { DocSourceFile } from './DocBlocks'
import { PageFooter } from './PageFooter'
import { SwtPageIntro } from './SwtPageIntro'
import { TpaPropsTable } from './TpaPropsTable'
import type { TpaProp } from './TpaPropsTable'
import { findPage, neighbours } from '../nav'
import '../pages/DocsPage.css'

interface TpaTemplatePageProps {
  /** Route of this page (a DOCS.* value), used for the Previous/Next links. */
  path: string
  title: string
  lede: string
  chips: string[]
  /** Sentence under the "Layouts" heading. */
  layoutsIntro: string
  /** The live layout previews (rendered inside the example panel). */
  layouts: ReactNode
  /** Code panel for the previews: the example file's own source text and its file name. */
  layoutsCode: string
  layoutsFile: string
  /** The "Responsive" row (desktop, tablet and mobile screens). */
  responsive: ReactNode
  /** Rows of the Figma properties table (Variant, Device). */
  properties: TpaProp[]
  /** Repo files behind the previews (shown in the Source section, .tsx first). */
  sourceFiles: DocSourceFile[]
}

/**
 * Shared page for the auth templates (Sign In, Sign Up, Verification, Password Reset): intro, Layouts, Responsive, Figma
 * properties, Source. Section ids are layouts / responsive / figma-properties / source (see the page toc files).
 */
export function TpaTemplatePage(p: TpaTemplatePageProps) {
  const page = findPage(p.path)!
  const { prev, next } = neighbours(page)
  return (
    <article className="docs-page">
      <SwtPageIntro eyebrow="Templates" title={p.title} lede={p.lede} chips={p.chips} />

      <section className="docs-section" aria-labelledby="layouts">
        <h2 className="docs-h2" id="layouts">Layouts</h2>
        <p className="docs-p">{p.layoutsIntro}</p>
        <DocExample code={p.layoutsCode} filename={p.layoutsFile} stack>
          {p.layouts}
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="responsive">
        <h2 className="docs-h2" id="responsive">Responsive</h2>
        <p className="docs-p">Every layout ships at 1920 desktop, 768 tablet and 430 mobile, matching the Layout &amp; Grid breakpoints.</p>
        {p.responsive}
      </section>

      <section className="docs-section" aria-labelledby="figma-properties">
        <h2 className="docs-h2" id="figma-properties">Figma properties</h2>
        <TpaPropsTable props={p.properties} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the {p.title} screens above, with the shared screen, layout and form pieces and their styles.</p>
        <DocSource label={`${p.title} source`} files={p.sourceFiles} />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
