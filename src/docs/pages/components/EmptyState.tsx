import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { EmptyState } from '../../components/EmpEmptyState'
import { emptyStateOrder, emptyStates } from '../../components/empData'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './EmptyState.css'

const emptyStateCode = [
  'import { EmptyState } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <EmptyState',
  '        variant="access-denied"',
  '        onAction={(label) => console.log(label)}',
  '      />',
  '      <EmptyState variant="activity" />',
  '    </>',
  '  );',
  '}',
].join('\n')

const galleryCode = [
  'import { EmptyState } from "@matrstudio/ui";',
  '',
  'const variants = [',
  '  "access-denied", "activity", "bookmark", "calendar", "campaigns", "cart",',
  '  "comments", "contact", "dashboard", "data", "downloads", "fetching-data",',
  '  "file-upload", "filter", "inbox", "integrations", "internet-connection",',
  '  "nothing-to-analyze", "notifications", "payment-method", "pending-requests",',
  '  "reports", "reviews", "saved-items", "search-result", "subscription-expired",',
  '  "tasks", "unexpected-error", "welcome", "workspace",',
  '] as const;',
  '',
  'export function Example() {',
  '  return (',
  '    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))" }}>',
  '      {variants.map((variant) => (',
  '        <EmptyState key={variant} variant={variant} />',
  '      ))}',
  '    </div>',
  '  );',
  '}',
].join('\n')

/** Components / Feedback & Status / Empty State (Figma "Empty State • Desktop" 37:13326). Section ids are listed in emptyState.toc.ts. */
export default function EmptyStateDocsPage() {
  const page = findPage(DOCS.emptyState)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Empty State"
        lede="A placeholder component to display when there is no data."
        chips={['1 component', '30 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="empty-state">
        <h2 className="docs-h2" id="empty-state">Empty State</h2>
        <p className="docs-p">
          Thirty illustrated empty states in a soft grey plug-and-socket style, each with a title, a line of copy and actions.
        </p>
        <DocExample code={emptyStateCode} filename="EmptyState.tsx" stack>
          <EmptyState variant="access-denied" />
          <EmptyState variant="activity" />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: emptyStateOrder.map((v) => emptyStates[v].name).join(', '),
              defaultValue: 'Data',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="all-states">
        <h2 className="docs-h2" id="all-states">All states</h2>
        <p className="docs-p">Every variant, with the title, copy and actions it ships with. The code name is under each state.</p>
        <div className="emp-gallery">
          {emptyStateOrder.map((v) => (
            <figure className="emp-gallery__item" key={v}>
              <EmptyState variant={v} />
              <figcaption className="emp-gallery__name"><code>{v}</code></figcaption>
            </figure>
          ))}
        </div>
        <DocExample code={galleryCode} filename="EmptyStates.tsx">
          <span className="emp-gallery__hint">Renders the grid above.</span>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Empty State used on this page. Copy the files into your project.</p>
        <DocSource
          label="Empty State source"
          files={[
            { name: 'EmpEmptyState.tsx', path: 'docs/components/EmpEmptyState.tsx' },
            { name: 'EmpEmptyState.css', path: 'docs/components/EmpEmptyState.css' },
            { name: 'empData.ts', path: 'docs/components/empData.ts' },
            { name: 'empGlyphs.ts', path: 'docs/components/empGlyphs.ts' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
