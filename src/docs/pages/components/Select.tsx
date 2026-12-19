import { useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SelIntro } from '../../components/SelIntro'
import { SelMultiSelect } from '../../components/SelMultiSelect'
import { SelSelect } from '../../components/SelSelect'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

// Each example below is a complete, runnable component. The code shown under the preview is its source, so what you
// see is what the snippet renders. (Drop the file next to SelSelect.tsx / SelMultiSelect.tsx to run it.)

function SelectExample() {
  const [item, setItem] = useState('')

  return (
    <>
      <SelSelect label="Select" variant="default" value={item} onChange={setItem} />
      <SelSelect label="Select with Icon" variant="icon" />
    </>
  )
}

const selectCode = `import { useState } from "react";
import { SelSelect } from "./SelSelect";

export function SelectExample() {
  const [item, setItem] = useState("");

  return (
    <>
      <SelSelect label="Select" variant="default" value={item} onChange={setItem} />
      <SelSelect label="Select with Icon" variant="icon" />
    </>
  );
}
`

function MultiSelectExample() {
  return (
    <>
      <SelMultiSelect label="Multi Select" variant="labeled" defaultValue={['amy123@gmail.com']} />
      <SelMultiSelect
        label="Multi Select"
        variant="without-labels"
        defaultValue={['amy123@gmail.com', 'ada@matrstudio.com']}
      />
    </>
  )
}

const multiSelectCode = `import { SelMultiSelect } from "./SelMultiSelect";

export function MultiSelectExample() {
  return (
    <>
      <SelMultiSelect label="Multi Select" variant="labeled" defaultValue={["amy123@gmail.com"]} />
      <SelMultiSelect
        label="Multi Select"
        variant="without-labels"
        defaultValue={["amy123@gmail.com", "ada@matrstudio.com"]}
      />
    </>
  );
}
`

/** Components / Actions & Forms / Select (Figma "Select • Desktop" 31:7866). Section ids are listed in select.toc.ts. */
export default function SelectPage() {
  const page = findPage(DOCS.select)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SelIntro
        title="Select"
        lede="Interactive fields where users can enter text, numbers, or other data for forms and searches."
        chips={['2 components', '9 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="select">
        <h2 className="docs-h2" id="select">Select</h2>
        <p className="docs-p">Pick one option from a list, with icon, user, flag or time variants.</p>
        <DocExample code={selectCode} filename="SelectExample.tsx" stack>
          <SelectExample />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: 'Default, With Icon, User, Payment Method, Country Flag, Time Picker',
              defaultValue: 'Default',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="multi-select">
        <h2 className="docs-h2" id="multi-select">Multi Select</h2>
        <p className="docs-p">
          Interactive fields where users can enter multiple instances of text, numbers, or other data for forms and
          searches.
        </p>
        <DocExample code={multiSelectCode} filename="MultiSelectExample.tsx" stack>
          <MultiSelectExample />
        </DocExample>
        <DocPropsTable props={[{ name: 'Variant', values: 'Labeled, Without Labels, Badges Below', defaultValue: 'Labeled' }]} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the Select and Multi Select components used on this page. Copy the files into your
          project; the styles are written against the theme variables in <code>tokens.css</code>.
        </p>
        <DocSource
          label="Select source"
          files={[
            { name: 'SelSelect.tsx', path: 'docs/components/SelSelect.tsx' },
            { name: 'SelMultiSelect.tsx', path: 'docs/components/SelMultiSelect.tsx' },
            { name: 'SelPopover.tsx', path: 'docs/components/SelPopover.tsx' },
            { name: 'selData.tsx', path: 'docs/components/selData.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
            { name: 'SelSelect.css', path: 'docs/components/SelSelect.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
