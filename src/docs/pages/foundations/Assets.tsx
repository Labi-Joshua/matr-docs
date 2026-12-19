import type { ComponentType } from 'react'
import { AstBrandLogosExample } from '../../components/AstBrandLogosExample'
import brandLogosSource from '../../components/AstBrandLogosExample.tsx?raw'
import { AstCardMockupExample } from '../../components/AstCardMockupExample'
import cardMockupSource from '../../components/AstCardMockupExample.tsx?raw'
import { AstCompanyIconsExample } from '../../components/AstCompanyIconsExample'
import companyIconsSource from '../../components/AstCompanyIconsExample.tsx?raw'
import { AstCreditCardExample } from '../../components/AstCreditCardExample'
import creditCardSource from '../../components/AstCreditCardExample.tsx?raw'
import { AstCursorExample } from '../../components/AstCursorExample'
import cursorSource from '../../components/AstCursorExample.tsx?raw'
import { AstExample } from '../../components/AstExample'
import { AstFileFormatExample } from '../../components/AstFileFormatExample'
import fileFormatSource from '../../components/AstFileFormatExample.tsx?raw'
import { AstFlagsExample } from '../../components/AstFlagsExample'
import flagsSource from '../../components/AstFlagsExample.tsx?raw'
import { AstPropTable } from '../../components/AstPropTable'
import { AstStarRatingExample } from '../../components/AstStarRatingExample'
import starRatingSource from '../../components/AstStarRatingExample.tsx?raw'
import { DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import { assetSections } from './assets.data'
import dataSource from './assets.data.ts?raw'
import { sectionData } from './assets.source'

/** Each section's runnable example: the component that renders the preview, and its own source shown as the code sample. */
const examples: Record<string, { Example: ComponentType; filename: string; source: string }> = {
  'brand-logos': { Example: AstBrandLogosExample, filename: 'AstBrandLogosExample.tsx', source: brandLogosSource },
  'logo-icons-companies': { Example: AstCompanyIconsExample, filename: 'AstCompanyIconsExample.tsx', source: companyIconsSource },
  'country-flags': { Example: AstFlagsExample, filename: 'AstFlagsExample.tsx', source: flagsSource },
  'file-format-icon': { Example: AstFileFormatExample, filename: 'AstFileFormatExample.tsx', source: fileFormatSource },
  'star-rating': { Example: AstStarRatingExample, filename: 'AstStarRatingExample.tsx', source: starRatingSource },
  cursor: { Example: AstCursorExample, filename: 'AstCursorExample.tsx', source: cursorSource },
  'credit-card': { Example: AstCreditCardExample, filename: 'AstCreditCardExample.tsx', source: creditCardSource },
  'credit-card-mockup': { Example: AstCardMockupExample, filename: 'AstCardMockupExample.tsx', source: cardMockupSource },
}

const exampleFiles = Object.values(examples).map((e) => ({ name: e.filename, path: `docs/components/${e.filename}` }))

/** Docs page: Foundations / Assets (Figma frame 44:3581). Sections are rendered from assets.data.ts. */
export default function Assets() {
  const page = findPage(DOCS.assets)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Assets</h1>
        <p className="docs-lede">Logos, flags, file icons, ratings, cursors and card marks for real-world screens.</p>
      </header>

      {assetSections.map((s) => {
        const { Example, filename, source } = examples[s.id]
        return (
          <section key={s.id} className="docs-section" aria-labelledby={s.id}>
            <h2 id={s.id} className="docs-h2">{s.title}</h2>
            <p className="docs-p">{s.description}</p>
            <AstExample
              label={`${s.title} example`}
              code={source}
              filename={filename}
              data={{ name: 'assets.data.ts', code: sectionData(dataSource, s.id) }}
            >
              <Example />
            </AstExample>
            <AstPropTable props={s.props} />
          </section>
        )
      })}

      <section className="docs-section" aria-labelledby="source">
        <h2 id="source" className="docs-h2">Source</h2>
        <p className="docs-p">
          The complete source behind these galleries. Every example above is one of the files below, so you can copy it as is.
        </p>
        <h3 className="docs-h3">Gallery components and data</h3>
        <DocSource
          label="Asset gallery source"
          files={[
            { name: 'AstPreview.tsx', path: 'docs/components/AstPreview.tsx' },
            { name: 'AstPreview.css', path: 'docs/components/AstPreview.css' },
            { name: 'assets.data.ts', path: 'docs/pages/foundations/assets.data.ts' },
          ]}
        />
        <h3 className="docs-h3">Examples</h3>
        <DocSource label="Asset example files" files={exampleFiles} />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
