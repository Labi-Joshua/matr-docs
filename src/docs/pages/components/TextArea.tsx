import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { PhoMeta } from '../../components/PhoMeta'
import { TxaExample } from '../../components/TxaExample'
import exampleSource from '../../components/TxaExample.tsx?raw'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

/** Components > Actions & Forms > Text Area (Figma "Text Area • Desktop" 31:6978). Section ids are in textArea.toc.ts. */
export default function TextAreaPage() {
  const page = findPage(DOCS.textArea)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Text Area</h1>
        <p className="docs-lede">Interactive fields where users can enter text, numbers, or other data for forms and searches.</p>
        <PhoMeta items={['1 component', '30 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="text-area">
        <h2 className="docs-h2" id="text-area">Text Area</h2>
        <p className="docs-p">Multi-line field with optional hint, character count, sub label and required indicator.</p>
        {/* The preview renders the same file the code panel shows. */}
        <DocExample code={exampleSource} filename="TxaExample.tsx" stack>
          <TxaExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Label Text', values: 'Text', defaultValue: 'Description' },
            { name: 'Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Placeholder', values: 'True, False', defaultValue: 'true' },
            { name: 'Placeholder Text', values: 'Text', defaultValue: 'Placeholder text...' },
            { name: 'Hint', values: 'True, False', defaultValue: 'false' },
            { name: 'Hint Text', values: 'Text', defaultValue: 'Hint placeholder to …' },
            { name: 'Resizable Indicator', values: 'True, False', defaultValue: 'true' },
            { name: 'Character Count', values: 'True, False', defaultValue: 'false' },
            { name: 'Required Indicator', values: 'True, False', defaultValue: 'false' },
            { name: 'Sub label', values: 'True, False', defaultValue: 'false' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the text area used on this page, with its styles.</p>
        <DocSource
          label="Text Area source"
          files={[
            { name: 'TxaTextArea.tsx', path: 'docs/components/TxaTextArea.tsx' },
            { name: 'TxaTextArea.css', path: 'docs/components/TxaTextArea.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
