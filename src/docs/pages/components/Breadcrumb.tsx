import { BrdBreadcrumb } from '../../components/BrdBreadcrumb'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

// Figma "Breadcrumb • Desktop" (36:2265): the usage code shown in the design's collapsed code panel.
const breadcrumbCode = [
  'import { Breadcrumb } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <Breadcrumb',
  '      dividerType="chevron"',
  '      breadcrumb="level-1"',
  '    />',
  '  );',
  '}',
].join('\n')

/** Components / Navigation / Breadcrumb. Section ids are listed in breadcrumb.toc.ts. */
export default function BreadcrumbPage() {
  const page = findPage(DOCS.breadcrumb)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Navigation"
        title="Breadcrumb"
        lede="Provides a navigation trail to help users track their location within a multi-page hierarchy."
        chips={['1 component', '18 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="breadcrumb">
        <h2 className="docs-h2" id="breadcrumb">Breadcrumb</h2>
        <p className="docs-p">Chevron, dot or slash dividers, from one to six levels deep.</p>
        <DocExample code={breadcrumbCode} filename="Breadcrumb.tsx">
          <BrdBreadcrumb dividerType="chevron" breadcrumb="level-1" />
          <BrdBreadcrumb dividerType="dot" breadcrumb="level-1" />
          <BrdBreadcrumb dividerType="slash" breadcrumb="level-1" />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Divider Type', values: 'Chevron, Dot, Slash', defaultValue: 'Chevron' },
            { name: 'Breadcrumb', values: 'Level 0, Level 1, Level 2, Level 3, Level 4, Level 5', defaultValue: 'Level 1' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Breadcrumb used on this page. Copy the files into your project.</p>
        <DocSource
          label="Breadcrumb source"
          files={[
            { name: 'BrdBreadcrumb.tsx', path: 'docs/components/BrdBreadcrumb.tsx' },
            { name: 'BrdBreadcrumb.css', path: 'docs/components/BrdBreadcrumb.css' },
            { name: 'Link.tsx', path: 'components/Link.tsx' },
            { name: 'router.ts', path: 'router.ts' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
