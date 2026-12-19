import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { PhoExample } from '../../components/PhoExample'
import exampleSource from '../../components/PhoExample.tsx?raw'
import { PhoMeta } from '../../components/PhoMeta'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

/** Components > Actions & Forms > Phone Number (Figma "Phone Number • Desktop" 31:4290). Section ids are in phoneNumber.toc.ts. */
export default function PhoneNumberPage() {
  const page = findPage(DOCS.phoneNumber)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Phone Number</h1>
        <p className="docs-lede">Interactive fields where users can enter text, numbers, or other data for forms and searches.</p>
        <PhoMeta items={['1 component', '4 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="phone-number">
        <h2 className="docs-h2" id="phone-number">Phone Number</h2>
        <p className="docs-p">Phone field with a country code, a flag or neither.</p>
        {/* The preview renders the same file the code panel shows, so the sample always matches what runs. */}
        <DocExample code={exampleSource} filename="PhoExample.tsx" stack>
          <PhoExample />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: 'Default, With Country Code, With Country Flag, Without Country Flag',
              defaultValue: 'Default',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the phone field used on this page: the field, its flags and the country list. The United
          States flag artwork is two small SVG files in <code>src/assets/docs/components/phone-number/</code>.
        </p>
        <DocSource
          label="Phone Number source"
          files={[
            { name: 'PhoField.tsx', path: 'docs/components/PhoField.tsx' },
            { name: 'PhoField.css', path: 'docs/components/PhoField.css' },
            { name: 'PhoFlag.tsx', path: 'docs/components/PhoFlag.tsx' },
            { name: 'phoCountries.ts', path: 'docs/components/phoCountries.ts' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
