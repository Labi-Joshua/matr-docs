import { CodeArea } from '../../components/CdaCodeArea'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const code = [
  'import { CodeArea } from "@matrstudio/ui";',
  '',
  'const html = `<div class="container">',
  '',
  '  <div class="box">',
  '    <h2>The quick brown fox jumps over the lazy dog</h2>',
  '  </div>',
  '',
  '</div>`;',
  '',
  'export function Example() {',
  '  return (',
  '    <CodeArea',
  '      header',
  '      numberLines',
  '      tabs={[{ label: "npm" }, { label: "bun" }, { label: "yarn" }, { label: "pnpm" }]}',
  '      code={html}',
  '    />',
  '  );',
  '}',
].join('\n')

/** Components / Data Display / Code Area (Figma "Code Area • Desktop" 39:12463). Section ids are listed in codeArea.toc.ts. */
export default function CodeAreaPage() {
  const page = findPage(DOCS.codeArea)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Data Display"
        title="Code Area"
        lede="Displays formatted code snippets with syntax highlighting for readability and quick copying."
        chips={['1 component', '1 variant', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="code-area">
        <h2 className="docs-h2" id="code-area">Code Area</h2>
        <p className="docs-p">Dark code block with tabs, copy button and optional line numbers.</p>
        <DocExample code={code} filename="CodeArea.tsx">
          <CodeArea />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Header', values: 'True, False', defaultValue: 'true' },
            { name: 'Number Lines', values: 'True, False', defaultValue: 'true' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Code Area used on this page. Copy the files into your project.</p>
        <DocSource
          label="Code Area source"
          files={[
            { name: 'CdaCodeArea.tsx', path: 'docs/components/CdaCodeArea.tsx' },
            { name: 'CdaCodeArea.css', path: 'docs/components/CdaCodeArea.css' },
            { name: 'cdaSample.ts', path: 'docs/components/cdaSample.ts' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
