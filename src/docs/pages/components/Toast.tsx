import { useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import box from '../../../assets/docs/components/alert/box.svg'
import { MaskIcon } from '../../components/Icon'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { ToaDemo } from '../../components/ToaDemo'
import { ToaToast } from '../../components/ToaToast'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Toast.css'

const toastCode = [
  'import { useState } from "react";',
  'import { Toast } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [open, setOpen] = useState(true);',
  '',
  '  if (!open) return null;',
  '',
  '  return (',
  '    <Toast',
  '      tone="primary"',
  '      titleText="Toast Title"',
  '      onSecondary={() => setOpen(false)}',
  '      onPrimary={() => setOpen(false)}',
  '    >',
  '      Toast description message',
  '    </Toast>',
  '  );',
  '}',
].join('\n')

const demoCode = [
  'import { ToastProvider, useToast } from "@matrstudio/ui";',
  '',
  'function SaveButton() {',
  '  const toast = useToast();',
  '',
  '  return (',
  '    <button',
  '      onClick={() =>',
  '        toast.show({',
  '          tone: "success",',
  '          title: "Lesson completed",',
  '          description: "Nice work, on to lesson 5.",',
  '          actionLabel: "Undo",',
  '          onAction: () => console.log("Undone"),',
  '        })',
  '      }',
  '    >',
  '      Show toast',
  '    </button>',
  '  );',
  '}',
  '',
  'export function Example() {',
  '  return (',
  '    <ToastProvider>',
  '      <SaveButton />',
  '    </ToastProvider>',
  '  );',
  '}',
].join('\n')

const toastProps: DocProp[] = [
  { name: 'Title Text', values: 'Text', defaultValue: 'Toast Title' },
  { name: 'Icon', values: 'True, False', defaultValue: 'true' },
  { name: 'Description', values: 'True, False', defaultValue: 'true' },
  { name: 'Close Button', values: 'True, False', defaultValue: 'false' },
  { name: 'Description Text', values: 'Text', defaultValue: 'Toast description me…' },
  { name: 'Action Buttons', values: 'True, False', defaultValue: 'true' },
  { name: 'Title', values: 'True, False', defaultValue: 'true' },
  { name: 'Primary Action', values: 'True, False', defaultValue: 'true' },
  { name: 'Secondary Action', values: 'True, False', defaultValue: 'true' },
  { name: 'State', values: 'Primary 🟣, Neutral ⚪, Success 🟢, Error 🔴, Warning 🟡, Info 🔵', defaultValue: 'Primary 🟣' },
]

/** Components / Feedback & Status / Toast (Figma "Toast • Desktop" 36:12393). Section ids are listed in toast.toc.ts. */
export default function ToastPage() {
  const page = findPage(DOCS.toast)!
  const { prev, next } = neighbours(page)
  const [shown, setShown] = useState({ first: true, second: true })

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Toast"
        lede="A small, temporary message that appears briefly to provide feedback or status updates."
        chips={['1 component', '36 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="toast">
        <h2 className="docs-h2" id="toast">Toast</h2>
        <p className="docs-p">Six colours, three styles, with buttons beside or below the message.</p>
        <DocExample code={toastCode} filename="Toast.tsx" stack>
          {shown.first && (
            <ToaToast
              onPrimary={() => setShown((s) => ({ ...s, first: false }))}
              onSecondary={() => setShown((s) => ({ ...s, first: false }))}
            />
          )}
          {shown.second && (
            <ToaToast
              tone="neutral"
              icon={<MaskIcon src={box} size={20} />}
              onPrimary={() => setShown((s) => ({ ...s, second: false }))}
              onSecondary={() => setShown((s) => ({ ...s, second: false }))}
            />
          )}
          {!shown.first && !shown.second && (
            <button type="button" className="fb-restore" onClick={() => setShown({ first: true, second: true })}>
              Show toasts again
            </button>
          )}
        </DocExample>
        <DocPropsTable props={toastProps} />
      </section>

      <section className="docs-section" aria-labelledby="toast-demo">
        <h2 className="docs-h2" id="toast-demo">Try it</h2>
        <p className="docs-p">
          Pick a colour and press Show toast. Toasts stack in the corner, close themselves after five seconds, pause while you
          hover or focus them, and are announced to screen readers.
        </p>
        <ToaDemo />
        <DocSource
          label="Toast usage"
          files={[{ name: 'Usage.tsx', code: demoCode }]}
          defaultExpanded
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Toast and the toast system used on this page. Copy the files into your project.</p>
        <DocSource
          label="Toast source"
          files={[
            { name: 'ToaToast.tsx', path: 'docs/components/ToaToast.tsx' },
            { name: 'ToaToast.css', path: 'docs/components/ToaToast.css' },
            { name: 'ToaProvider.tsx', path: 'docs/components/ToaProvider.tsx' },
            { name: 'ToaProvider.css', path: 'docs/components/ToaProvider.css' },
            { name: 'toaContext.ts', path: 'docs/components/toaContext.ts' },
            { name: 'AltTones.css', path: 'docs/components/AltTones.css' },
            { name: 'AltAlert.tsx', path: 'docs/components/AltAlert.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
