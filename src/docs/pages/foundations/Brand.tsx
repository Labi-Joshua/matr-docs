import { BrandAppIconExample } from '../../components/BrandAppIconExample'
import appIconExampleSource from '../../components/BrandAppIconExample.tsx?raw'
import { DocSource } from '../../components/DocBlocks'
import { BrandEmailExample } from '../../components/BrandEmailExample'
import emailExampleSource from '../../components/BrandEmailExample.tsx?raw'
import { BrandExample } from '../../components/BrandExample'
import { BrandPropsTable } from '../../components/BrandPropsTable'
import { BrandShareCardExample } from '../../components/BrandShareCardExample'
import shareCardExampleSource from '../../components/BrandShareCardExample.tsx?raw'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

/** Foundations / Brand (Figma "Brand • Desktop" 44:2265). Section ids are listed in brand.toc.ts. */
export default function Brand() {
  const page = findPage(DOCS.brand)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Foundations</span>
        <h1 className="docs-h1">Brand</h1>
        <p className="docs-lede">
          Brand pieces that live outside the app UI: the app icon, transactional emails and social share cards. They use
          the full matrstudio wordmark, Manrope, and the orange brand ribbon.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="brand-app-icon">
        <h2 className="docs-h2" id="brand-app-icon">Brand / App Icon</h2>
        <p className="docs-p">
          The m. monogram on a white tile with a hairline edge, locked to light mode so it looks the same anywhere.
        </p>
        <BrandExample code={appIconExampleSource} filename="BrandAppIconExample.tsx">
          <BrandAppIconExample />
        </BrandExample>
        <BrandPropsTable props={[{ name: 'Size', values: '32, 48, 64, 128', defaultValue: '32' }]} />
      </section>

      <section className="docs-section" aria-labelledby="brand-email">
        <h2 className="docs-h2" id="brand-email">Brand / Email</h2>
        <p className="docs-p">Receipt-card email layout. Links, not codes. Light and dark versions come from the theme mode.</p>
        <BrandExample code={emailExampleSource} filename="BrandEmailExample.tsx" stack>
          <BrandEmailExample />
        </BrandExample>
        <BrandPropsTable
          props={[{ name: 'Type', values: 'Confirm email, Reset password, Waitlist invite, Path completed', defaultValue: 'Confirm email' }]}
        />
      </section>

      <section className="docs-section" aria-labelledby="brand-share-card">
        <h2 className="docs-h2" id="brand-share-card">Brand / Share Card</h2>
        <p className="docs-p">1200 × 630 Open Graph image for achievements and new paths.</p>
        <BrandExample code={shareCardExampleSource} filename="BrandShareCardExample.tsx" stack>
          <BrandShareCardExample />
        </BrandExample>
        <BrandPropsTable props={[{ name: 'Type', values: 'Path completed, New path', defaultValue: 'Path completed' }]} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source behind the Brand previews on this page. Copy the files into your project.</p>

        <h3 className="docs-h3">App icon</h3>
        <DocSource
          label="App icon source"
          files={[
            { name: 'BrandAppIconTile.tsx', path: 'docs/components/BrandAppIconTile.tsx' },
            { name: 'BrandAppIconTile.css', path: 'docs/components/BrandAppIconTile.css' },
          ]}
        />

        <h3 className="docs-h3">Email</h3>
        <DocSource
          label="Email source"
          files={[
            { name: 'BrandEmailPreview.tsx', path: 'docs/components/BrandEmailPreview.tsx' },
            { name: 'BrandEmailPreview.css', path: 'docs/components/BrandEmailPreview.css' },
            { name: 'brandPreviewData.ts', path: 'docs/components/brandPreviewData.ts' },
          ]}
        />

        <h3 className="docs-h3">Share card</h3>
        <DocSource
          label="Share card source"
          files={[
            { name: 'BrandShareCardPreview.tsx', path: 'docs/components/BrandShareCardPreview.tsx' },
            { name: 'BrandShareCardPreview.css', path: 'docs/components/BrandShareCardPreview.css' },
            { name: 'brandPreviewData.ts', path: 'docs/components/brandPreviewData.ts' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
