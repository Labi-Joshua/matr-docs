import { CalExample } from '../../components/CalExample'
import exampleSource from '../../components/CalExample.tsx?raw'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Calendar.css'

/** Components / Actions & Forms / Calendar (Figma "Calendar • Desktop" 34:14607). Section ids are listed in calendar.toc.ts. */
export default function CalendarDocsPage() {
  const page = findPage(DOCS.calendar)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Actions & Forms"
        title="Calendar"
        lede="Enables users to select, view, and manage dates, appointments, and scheduling efficiently."
        chips={['1 component', '5 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="calendar">
        <h2 className="docs-h2" id="calendar">Calendar</h2>
        <p className="docs-p">Single or double month, quick year and month select, and time input.</p>
        <DocExample code={exampleSource} filename="CalExample.tsx">
          <CalExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Quick View', values: 'True, False', defaultValue: 'false' },
            { name: 'Footer Action', values: 'True, False', defaultValue: 'false' },
            { name: 'Time Picker', values: 'True, False', defaultValue: 'false' },
            {
              name: 'Variant',
              values: 'Single Calendar, Double Calendar, Quick Select Year & Month, Manual Time Input, Calendar…',
              defaultValue: 'Single Calendar',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Calendar used on this page, with the date helpers and the example layout. Copy the files into your project.</p>
        <DocSource
          label="Calendar source"
          files={[
            { name: 'CalExample.tsx', path: 'docs/components/CalExample.tsx' },
            { name: 'CalCalendar.tsx', path: 'docs/components/CalCalendar.tsx' },
            { name: 'CalCalendar.css', path: 'docs/components/CalCalendar.css' },
            { name: 'Calendar.css', path: 'docs/pages/components/Calendar.css' },
            { name: 'calDate.ts', path: 'docs/components/calDate.ts' },
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
