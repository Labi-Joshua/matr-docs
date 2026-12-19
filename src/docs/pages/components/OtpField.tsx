import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { OtpBoxedExample } from '../../components/OtpBoxedExample'
import boxedSource from '../../components/OtpBoxedExample.tsx?raw'
import { OtpFormExample } from '../../components/OtpFormExample'
import formSource from '../../components/OtpFormExample.tsx?raw'
import { PageFooter } from '../../components/PageFooter'
import { PhoMeta } from '../../components/PhoMeta'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

/** Components > Actions & Forms > OTP Field (Figma "OTP Field • Desktop" 31:6042). Section ids are in otpField.toc.ts. */
export default function OtpFieldPage() {
  const page = findPage(DOCS.otpField)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">OTP Field</h1>
        <p className="docs-lede">Interactive fields where users can enter text, numbers, or other data for forms and searches.</p>
        <PhoMeta items={['2 components', '31 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="otp-code-boxed">
        <h2 className="docs-h2" id="otp-code-boxed">OTP Code Boxed</h2>
        <p className="docs-p">One box per digit, in six sizes and five states.</p>
        {/* Each preview renders the same file its code panel shows. */}
        <DocExample code={boxedSource} filename="OtpBoxedExample.tsx" stack>
          <OtpBoxedExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Label Text', values: 'Text', defaultValue: 'Verification Code' },
            { name: 'Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Required Indicator', values: 'True, False', defaultValue: 'false' },
            { name: 'Placeholder', values: 'True, False', defaultValue: 'true' },
            { name: 'Hint Text', values: 'Text', defaultValue: 'Hint placeholder to …' },
            { name: 'Hint', values: 'True, False', defaultValue: 'false' },
            { name: 'Sub label', values: 'True, False', defaultValue: 'false' },
            { name: 'Info Icon Label', values: 'True, False', defaultValue: 'false' },
            { name: 'Info Icon Hint', values: 'True, False', defaultValue: 'true' },
            // Figma lists "Sub label" twice (a toggle, then its text). The trailing space keeps the two React keys distinct.
            { name: 'Sub label ', values: 'Text', defaultValue: 'Sublabel' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="otp-form">
        <h2 className="docs-h2" id="otp-form">OTP Form</h2>
        <p className="docs-p">A ready-made one-time code form.</p>
        <DocExample code={formSource} filename="OtpFormExample.tsx" stack>
          <OtpFormExample />
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of both one-time code fields used on this page, with their styles.</p>
        <DocSource
          label="OTP Field source"
          files={[
            { name: 'OtpBoxes.tsx', path: 'docs/components/OtpBoxes.tsx' },
            { name: 'OtpBoxes.css', path: 'docs/components/OtpBoxes.css' },
            { name: 'OtpFormField.tsx', path: 'docs/components/OtpFormField.tsx' },
            { name: 'OtpFormField.css', path: 'docs/components/OtpFormField.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
