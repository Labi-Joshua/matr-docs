import { useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SelIntro } from '../../components/SelIntro'
import { SrchField } from '../../components/SrchField'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

// The example below is a complete, runnable component; the code shown under the preview is its source.
// (Drop the file next to SrchField.tsx to run it.)

function SearchExample() {
  const [query, setQuery] = useState('')

  return (
    <>
      <SrchField label="Search" variant="default" value={query} onChange={setQuery} />
      <SrchField label="Search" variant="badge" />
    </>
  )
}

const searchCode = `import { useState } from "react";
import { SrchField } from "./SrchField";

export function SearchExample() {
  const [query, setQuery] = useState("");

  return (
    <>
      <SrchField label="Search" variant="default" value={query} onChange={setQuery} />
      <SrchField label="Search" variant="badge" />
    </>
  );
}
`

/** Components / Actions & Forms / Search (Figma "Search • Desktop" 31:11883). Section ids are listed in search.toc.ts. */
export default function SearchPage() {
  const page = findPage(DOCS.search)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SelIntro
        title="Search"
        lede="Interactive fields where users can enter text, numbers, or other data for forms and searches."
        chips={['1 component', '2 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="search">
        <h2 className="docs-h2" id="search">Search</h2>
        <p className="docs-p">Search field, with an optional badge.</p>
        <DocExample code={searchCode} filename="SearchExample.tsx" stack>
          <SearchExample />
        </DocExample>
        <DocPropsTable props={[{ name: 'Variant', values: 'Default, With Badge', defaultValue: 'Default' }]} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the Search field used on this page. Copy the files into your project; the styles are
          written against the theme variables in <code>tokens.css</code>.
        </p>
        <DocSource
          label="Search source"
          files={[
            { name: 'SrchField.tsx', path: 'docs/components/SrchField.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
            { name: 'SrchField.css', path: 'docs/components/SrchField.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
