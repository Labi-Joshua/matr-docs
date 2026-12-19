import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { DtpExample } from '../../components/DtpExample'
import exampleSource from '../../components/DtpExample.tsx?raw'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './DatePicker.css'

/** Components / Actions & Forms / Date Picker (Figma "Date Picker • Desktop" 34:13739). Section ids: datePicker.toc.ts. */
export default function DatePickerDocsPage() {
  const page = findPage(DOCS.datePicker)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Actions & Forms"
        title="Date Picker"
        lede="Interactive fields where users can enter text, numbers, or other data for forms and searches."
        chips={['1 component', '4 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="date-picker">
        <h2 className="docs-h2" id="date-picker">Date Picker</h2>
        <p className="docs-p">Pick a single date or a range, from a calendar or by typing.</p>
        <DocExample code={exampleSource} filename="DtpExample.tsx" stack>
          <DtpExample />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: 'Default, Manual Date Entry, Default Range, Manual Range Entry',
              defaultValue: 'Default',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Date Picker used on this page, with the Calendar it opens and the date helpers. Copy the files into your project.</p>
        <DocSource
          label="Date Picker source"
          files={[
            { name: 'DtpExample.tsx', path: 'docs/components/DtpExample.tsx' },
            { name: 'DtpPicker.tsx', path: 'docs/components/DtpPicker.tsx' },
            { name: 'CalCalendar.tsx', path: 'docs/components/CalCalendar.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
            { name: 'DtpPicker.css', path: 'docs/components/DtpPicker.css' },
            { name: 'CalCalendar.css', path: 'docs/components/CalCalendar.css' },
            { name: 'calDate.ts', path: 'docs/components/calDate.ts' },
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
