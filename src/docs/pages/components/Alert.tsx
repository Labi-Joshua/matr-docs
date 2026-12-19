import { useState } from 'react'
import { AltAlert } from '../../components/AltAlert'
import { AltBlocks } from '../../components/AltBlocks'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Alert.css'

const alertCode = [
  'import { useState } from "react";',
  'import { Alert } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [open, setOpen] = useState(true);',
  '',
  '  if (!open) return null;',
  '',
  '  return (',
  '    <Alert',
  '      variant="outline"',
  '      tone="primary"',
  '      titleText="Alert Message"',
  '      actions={[{ label: "Button Label" }, { label: "Button Label" }]}',
  '      midSlot={{ label: "Button Label" }}',
  '      onDismiss={() => setOpen(false)}',
  '    >',
  '      Insert your alert description here',
  '    </Alert>',
  '  );',
  '}',
].join('\n')

const blocksCode = [
  'import { useState } from "react";',
  'import { AlertBlocks } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [open, setOpen] = useState(true);',
  '',
  '  if (!open) return null;',
  '',
  '  return (',
  '    <AlertBlocks',
  '      variant="cookie-policy"',
  '      onAction={() => console.log("Review changes")}',
  '      onDismiss={() => setOpen(false)}',
  '    />',
  '  );',
  '}',
].join('\n')

const alertProps: DocProp[] = [
  { name: 'Title Text', values: 'Text', defaultValue: 'Alert Message' },
  { name: 'Description Text', values: 'Text', defaultValue: 'Insert your alert de…' },
  { name: 'Trial Slot', values: 'True, False', defaultValue: 'true' },
  { name: 'Lead Slot', values: 'True, False', defaultValue: 'true' },
  { name: 'Description', values: 'True, False', defaultValue: 'true' },
  { name: 'Title', values: 'True, False', defaultValue: 'true' },
  { name: 'Lead Slot', values: 'Slot', defaultValue: '—' },
  { name: 'Mid Slot', values: 'Slot', defaultValue: '—' },
  { name: 'Trial Slot', values: 'Slot', defaultValue: '—' },
  { name: 'Variant', values: 'Outline, Strong, Soft, Soft Outline', defaultValue: 'Outline' },
]

const blocksProps: DocProp[] = [
  {
    name: 'Variant',
    values: '🟣 - Cookie Policy, 🟣 - Beta Feature, 🟣 - New Features, ⚪ - Session Timeout, ⚪ - Sched…',
    defaultValue: '🟣 - New Features',
  },
]

const actions = [{ label: 'Button Label' }, { label: 'Button Label' }]
const trailing = { label: 'Button Label' }

/** Components / Feedback & Status / Alert (Figma "Alert • Desktop" 36:8940). Section ids are listed in alert.toc.ts. */
export default function AlertPage() {
  const page = findPage(DOCS.alert)!
  const { prev, next } = neighbours(page)
  const [shown, setShown] = useState({ outline: true, strong: true })
  const [blocks, setBlocks] = useState({ cookie: true, beta: true })

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Alert"
        lede="Displays important messages that require immediate user attention, action, or acknowledgement."
        chips={['2 components', '42 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="alert">
        <h2 className="docs-h2" id="alert">Alert</h2>
        <p className="docs-p">Outline, Strong, Soft and Soft Outline, in six colours.</p>
        <DocExample code={alertCode} filename="Alert.tsx" stack>
          {shown.outline && (
            <AltAlert variant="outline" actions={actions} midSlot={trailing} onDismiss={() => setShown((s) => ({ ...s, outline: false }))} />
          )}
          {shown.strong && (
            <AltAlert variant="strong" actions={actions} midSlot={trailing} onDismiss={() => setShown((s) => ({ ...s, strong: false }))} />
          )}
          {!shown.outline && !shown.strong && (
            <button type="button" className="fb-restore" onClick={() => setShown({ outline: true, strong: true })}>
              Show alerts again
            </button>
          )}
        </DocExample>
        <DocPropsTable props={alertProps} />
      </section>

      <section className="docs-section" aria-labelledby="alert-blocks">
        <h2 className="docs-h2" id="alert-blocks">Alert / Blocks</h2>
        <p className="docs-p">
          A key component for displaying critical notifications, confirmations, and prompts, ensuring users are immediately
          informed and can take necessary actions.
        </p>
        <DocExample code={blocksCode} filename="AlertBlocks.tsx" stack>
          {blocks.cookie && <AltBlocks variant="cookie-policy" onDismiss={() => setBlocks((s) => ({ ...s, cookie: false }))} />}
          {blocks.beta && <AltBlocks variant="beta-feature" onDismiss={() => setBlocks((s) => ({ ...s, beta: false }))} />}
          {!blocks.cookie && !blocks.beta && (
            <button type="button" className="fb-restore" onClick={() => setBlocks({ cookie: true, beta: true })}>
              Show blocks again
            </button>
          )}
        </DocExample>
        <DocPropsTable props={blocksProps} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Alert and Alert / Blocks used on this page. Copy the files into your project.</p>
        <DocSource
          label="Alert source"
          files={[
            { name: 'AltAlert.tsx', path: 'docs/components/AltAlert.tsx' },
            { name: 'AltAlert.css', path: 'docs/components/AltAlert.css' },
            { name: 'AltBlocks.tsx', path: 'docs/components/AltBlocks.tsx' },
            { name: 'AltTones.css', path: 'docs/components/AltTones.css' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
