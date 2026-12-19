import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { DlgStage } from '../../components/DlgStage'
import { DrwDrawer } from '../../components/DrwDrawer'
import { DrwLiveDemo } from '../../components/DrwLive'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const drawerCode = `import { useState } from "react";
import { Button, Drawer, Input } from "@matrstudio/ui";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        overlay="black-overlay"
        opensFrom="right"
        variant="default"
        handle={false}
        title="Billing Details"
        description="Manage cardholder information and regional tax settings."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save changes</Button>
          </>
        }
      >
        <Input label="Name on card" />
        <Input label="Card Number" placeholder="0000 0000 0000 0000" />
        <Input label="Address Line 1" />
      </Drawer>
    </>
  );
}`

/** Components / Overlays / Drawer (Figma "Drawer • Desktop" 38:6084). Section ids are listed in drawer.toc.ts. */
export default function DrawerPage() {
  const page = findPage(DOCS.drawer)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Overlays"
        title="Drawer"
        lede="A slide-in panel that provides additional content, navigation, settings, or interactive elements."
        chips={['1 component', '24 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="drawer">
        <h2 className="docs-h2" id="drawer">Drawer</h2>
        <p className="docs-p">
          Opens from any edge, default or floating, over a black, transparent or blurred overlay. On Matr Studio mobile
          web, use full screens instead.
        </p>
        <DocExample code={drawerCode} filename="Drawer.tsx" stack>
          <DlgStage overlay="black" align="end" naturalHeight={1024} label="Billing details drawer opening from the right over a black overlay">
            <DrwDrawer />
          </DlgStage>
          <DlgStage overlay="transparent" align="end" naturalHeight={1024} label="Billing details drawer opening from the right with no overlay">
            <DrwDrawer />
          </DlgStage>
          <DrwLiveDemo />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Handle', values: 'True, False', defaultValue: 'false' },
            { name: 'Overlay', values: 'Black Overlay, Transparent, Blur Overlay', defaultValue: 'Black Overlay' },
            { name: 'Opens from', values: '⬅️ Left, ➡️ Right, ⬇️ Bottom, ⬆️ Top', defaultValue: '➡️ Right' },
            { name: 'Variant', values: 'Default, Float', defaultValue: 'Default' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the drawer, the modal layer it opens in, and the shared field and button pieces. Copy the files into your project.</p>
        <DocSource
          label="Drawer source"
          files={[
            { name: 'DrwDrawer.tsx', path: 'docs/components/DrwDrawer.tsx' },
            { name: 'DrwDrawer.css', path: 'docs/components/DrwDrawer.css' },
            { name: 'DrwLive.tsx', path: 'docs/components/DrwLive.tsx' },
            { name: 'DrwLive.css', path: 'docs/components/DrwLive.css' },
            { name: 'DlgLayer.tsx', path: 'docs/components/DlgLayer.tsx' },
            { name: 'DlgLayer.css', path: 'docs/components/DlgLayer.css' },
            { name: 'DlgDialog.tsx', path: 'docs/components/DlgDialog.tsx' },
            { name: 'DlgDialog.css', path: 'docs/components/DlgDialog.css' },
            { name: 'DlgLive.tsx', path: 'docs/components/DlgLive.tsx' },
            { name: 'DlgStage.tsx', path: 'docs/components/DlgStage.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
