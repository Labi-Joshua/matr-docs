import save from '../../../assets/docs/components/dialog/save.svg'
import { DlgButton, DlgDialog } from '../../components/DlgDialog'
import { DlgPresetsLiveDemo, DlgLiveDemo } from '../../components/DlgLive'
import { DlgSignIn, DlgSignUp } from '../../components/DlgPresets'
import { DlgStage } from '../../components/DlgStage'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { MaskIcon } from '../../components/Icon'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Dialog.css'

const dialogCode = `import { useState } from "react";
import { Button, Dialog } from "@matrstudio/ui";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        overlay="black-overlay"
        icon="save"
        title="Unsaved changes"
        description="You have unsaved changes in this section. If you leave now, these edits will be lost."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Continue</Button>
          </>
        }
      />
    </>
  );
}`

const presetsCode = `import { useState } from "react";
import { Button, DialogPresets } from "@matrstudio/ui";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Sign in</Button>
      <DialogPresets
        open={open}
        onClose={() => setOpen(false)}
        header
        bodyContent
        footer
        variant="auth---sign-in"
      />
    </>
  );
}`

/** Unsaved-changes dialog as drawn in the Figma thumbnails (static, 1x, shown at one third scale). */
function UnsavedChanges() {
  return (
    <DlgDialog
      icon={<MaskIcon src={save} size={20} />}
      title="Unsaved changes"
      description="You have unsaved changes in this section. If you leave now, these edits will be lost."
      onClose={() => undefined}
      footer={
        <>
          <DlgButton>Cancel</DlgButton>
          <DlgButton variant="primary">Continue</DlgButton>
        </>
      }
    />
  )
}

/** Components / Overlays / Dialog (Figma "Dialog • Desktop" 38:2265). Section ids are listed in dialog.toc.ts. */
export default function DialogPage() {
  const page = findPage(DOCS.dialog)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Overlays"
        title="Dialog"
        lede="A pop-up overlay used for dialogs, confirmations, additional interactions, or detailed content."
        chips={['2 components', '38 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="dialog">
        <h2 className="docs-h2" id="dialog">Dialog</h2>
        <p className="docs-p">The overlay that holds a dialog: black, white, transparent or blurred.</p>
        <DocExample code={dialogCode} filename="Dialog.tsx" stack>
          <DlgStage overlay="black" label="Unsaved changes dialog over a black overlay">
            <UnsavedChanges />
          </DlgStage>
          <DlgStage overlay="blur" label="Unsaved changes dialog over a blurred overlay">
            <UnsavedChanges />
          </DlgStage>
          <DlgLiveDemo />
        </DocExample>
        <DocPropsTable
          props={[{ name: 'Overlay', values: 'Black Overlay, Transparent, White Overlay, Blur', defaultValue: 'Black Overlay' }]}
        />
      </section>

      <section className="docs-section" aria-labelledby="dialog-presets">
        <h2 className="docs-h2" id="dialog-presets">Dialog / Presets</h2>
        <p className="docs-p">Ready to use dialog samples for auth, carousels, contact and more.</p>
        <DocExample code={presetsCode} filename="DialogPresets.tsx" stack>
          <div className="dlg-presets" role="img" aria-label="Sign In and Sign Up dialogs">
            <div className="dlg-presets__item dlg-presets__item--short" inert>
              <DlgSignIn />
            </div>
            <div className="dlg-presets__item" inert>
              <DlgSignUp />
            </div>
          </div>
          <DlgPresetsLiveDemo />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Header', values: 'True, False', defaultValue: 'true' },
            { name: 'Footer', values: 'True, False', defaultValue: 'true' },
            { name: 'Body Content', values: 'True, False', defaultValue: 'true' },
            { name: 'Slot', values: 'Slot', defaultValue: '—' },
            {
              name: 'Variant',
              values: '🔑 Auth - Sign in, 📝 Auth - Sign up, 🔒 Auth - Password, 📧 Auth - Verify email, 💳 C…',
              defaultValue: '⚪ Dialog - No icon A…',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the dialog, the modal layer and the auth presets used on this page. Copy the files into your project.</p>
        <h3 className="docs-h3">Dialog and modal layer</h3>
        <DocSource
          label="Dialog source"
          files={[
            { name: 'DlgDialog.tsx', path: 'docs/components/DlgDialog.tsx' },
            { name: 'DlgDialog.css', path: 'docs/components/DlgDialog.css' },
            { name: 'DlgLayer.tsx', path: 'docs/components/DlgLayer.tsx' },
            { name: 'DlgLayer.css', path: 'docs/components/DlgLayer.css' },
            { name: 'DlgLive.tsx', path: 'docs/components/DlgLive.tsx' },
            { name: 'DlgLive.css', path: 'docs/components/DlgLive.css' },
            { name: 'DlgStage.tsx', path: 'docs/components/DlgStage.tsx' },
            { name: 'DlgStage.css', path: 'docs/components/DlgStage.css' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
        <h3 className="docs-h3">Auth presets</h3>
        <DocSource
          label="Dialog presets source"
          files={[
            { name: 'DlgPresets.tsx', path: 'docs/components/DlgPresets.tsx' },
            { name: 'DlgPresets.css', path: 'docs/components/DlgPresets.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
