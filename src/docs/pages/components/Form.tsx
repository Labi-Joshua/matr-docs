import type { ReactNode } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { FrmContactSupportExample } from '../../components/FrmContactSupportExample'
import contactSource from '../../components/FrmContactSupportExample.tsx?raw'
import { FrmFooterExample } from '../../components/FrmFooterExample'
import footerSource from '../../components/FrmFooterExample.tsx?raw'
import { FrmHeaderExample } from '../../components/FrmHeaderExample'
import headerSource from '../../components/FrmHeaderExample.tsx?raw'
import { FrmJoinWaitlistExample } from '../../components/FrmJoinWaitlistExample'
import waitlistSource from '../../components/FrmJoinWaitlistExample.tsx?raw'
import { FrmReportProblemExample } from '../../components/FrmReportProblemExample'
import reportSource from '../../components/FrmReportProblemExample.tsx?raw'
import { FrmSubmitResourceExample } from '../../components/FrmSubmitResourceExample'
import submitSource from '../../components/FrmSubmitResourceExample.tsx?raw'
import { FrmSuccessExample } from '../../components/FrmSuccessExample'
import successSource from '../../components/FrmSuccessExample.tsx?raw'
import { FupMeta } from '../../components/FupMeta'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import { formIntro, formSections, formSourceFiles } from './form.data'

// Each example is a real file: it renders the preview here and is shown, unchanged, as the code sample.
const examples: Record<string, { node: ReactNode; code: string; filename: string; stack: boolean }> = {
  'form-header': { node: <FrmHeaderExample />, code: headerSource, filename: 'FrmHeaderExample.tsx', stack: true },
  'form-footer': { node: <FrmFooterExample />, code: footerSource, filename: 'FrmFooterExample.tsx', stack: true },
  'form-success': { node: <FrmSuccessExample />, code: successSource, filename: 'FrmSuccessExample.tsx', stack: true },
  'form-submit-resource': { node: <FrmSubmitResourceExample />, code: submitSource, filename: 'FrmSubmitResourceExample.tsx', stack: false },
  'form-contact-support': { node: <FrmContactSupportExample />, code: contactSource, filename: 'FrmContactSupportExample.tsx', stack: false },
  'form-report-a-problem': { node: <FrmReportProblemExample />, code: reportSource, filename: 'FrmReportProblemExample.tsx', stack: false },
  'form-join-waitlist': { node: <FrmJoinWaitlistExample />, code: waitlistSource, filename: 'FrmJoinWaitlistExample.tsx', stack: false },
}

/** Docs page: Components / Actions & Forms / Form (Figma frame 35:13973). The four forms are real, working forms. */
export default function FormPage() {
  const page = findPage(DOCS.form)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">{formIntro.eyebrow}</p>
        <h1 className="docs-h1">{formIntro.title}</h1>
        <p className="docs-lede">{formIntro.lead}</p>
        <FupMeta items={formIntro.meta} />
      </header>

      {formSections.map((s) => {
        const ex = examples[s.id]
        return (
          <section key={s.id} className="docs-section" aria-labelledby={s.id}>
            <h2 id={s.id} className="docs-h2">{s.title}</h2>
            <p className="docs-p">{s.description}</p>
            <DocExample code={ex.code} filename={ex.filename} stack={ex.stack}>
              {ex.node}
            </DocExample>
            <DocPropsTable props={s.props} />
          </section>
        )
      })}

      <section className="docs-section" aria-labelledby="source">
        <h2 id="source" className="docs-h2">Source</h2>
        <p className="docs-p">The complete source of the form components and the four ready-made forms used on this page. Copy the files into your project.</p>
        <DocSource label="Form source" files={formSourceFiles} />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
