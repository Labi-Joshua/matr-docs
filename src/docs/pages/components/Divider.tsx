import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { DvdDivider } from '../../components/DvdDivider'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const dividerCode = [
  'import { DvdDivider } from "./DvdDivider";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <div style={{ width: 463 }}>',
  '        <DvdDivider orientation="horizontal" />',
  '      </div>',
  '      <div style={{ display: "flex", height: 463 }}>',
  '        <DvdDivider orientation="vertical" />',
  '      </div>',
  '      {/* also: <DvdDivider margin={16} dotted /> */}',
  '    </>',
  '  );',
  '}',
].join('\n')

/** Components / Data Display / Divider (Figma "Divider • Desktop" 39:11639). Section ids are listed in divider.toc.ts. */
export default function DividerPage() {
  const page = findPage(DOCS.divider)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Data Display"
        title="Divider"
        lede="Visually separates sections of content to enhance clarity, organization, and readability."
        chips={['1 component', '48 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="divider">
        <h2 className="docs-h2" id="divider">Divider</h2>
        <p className="docs-p">Horizontal or vertical, solid or dotted, with built-in margin options.</p>
        <DocExample code={dividerCode} filename="Divider.tsx" stack>
          <div style={{ width: 'min(463px, 100%)' }}>
            <DvdDivider orientation="horizontal" />
          </div>
          <div style={{ display: 'flex', height: 463 }}>
            <DvdDivider orientation="vertical" />
          </div>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Orientation', values: 'Horizontal, Vertical', defaultValue: 'Horizontal' },
            { name: 'Margin', values: '0px, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 16px, 20px, 40px, 60px', defaultValue: '0px' },
            { name: 'Dotted', values: 'False, True', defaultValue: 'False' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Divider used on this page. Copy the files into your project.</p>
        <DocSource
          label="Divider source"
          files={[
            { name: 'DvdDivider.tsx', path: 'docs/components/DvdDivider.tsx' },
            { name: 'DvdDivider.css', path: 'docs/components/DvdDivider.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
