import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { Spinner } from '../../components/SpnSpinner'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const spinnerCode = [
  'import { Spinner } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>',
  '      <Spinner variant="default" />',
  '      <Spinner variant="simple" />',
  '      <Spinner variant="spinner" />',
  '      <Spinner variant="wave" />',
  '    </div>',
  '  );',
  '}',
].join('\n')

/** Components / Feedback & Status / Spinner (Figma "Spinner • Desktop" 37:11304). Section ids are listed in spinner.toc.ts. */
export default function SpinnerDocsPage() {
  const page = findPage(DOCS.spinner)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Spinner"
        lede="A spinner is a visual UI component that signals an ongoing process to indicate that the system is busy."
        chips={['1 component', '4 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="spinner">
        <h2 className="docs-h2" id="spinner">Spinner</h2>
        <p className="docs-p">Default, Simple, Spinner and Wave styles.</p>
        <DocExample code={spinnerCode} filename="Spinner.tsx">
          <Spinner variant="default" />
          <Spinner variant="simple" />
          <Spinner variant="spinner" />
          <Spinner variant="wave" />
        </DocExample>
        <DocPropsTable
          props={[{ name: 'Variant', values: 'Default, Simple, Spinner, Wave', defaultValue: 'Simple' }]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Spinner used on this page. Copy the files into your project.</p>
        <DocSource
          label="Spinner source"
          files={[
            { name: 'SpnSpinner.tsx', path: 'docs/components/SpnSpinner.tsx' },
            { name: 'SpnSpinner.css', path: 'docs/components/SpnSpinner.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
