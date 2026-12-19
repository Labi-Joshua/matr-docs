import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { TpbDevices } from '../../components/TpbDevices'
import { TpbNewPasswordLayoutsExample } from '../../components/TpbNewPasswordLayoutsExample'
import layoutsSource from '../../components/TpbNewPasswordLayoutsExample.tsx?raw'
import { NewPasswordResponsive } from '../../components/TpbNewPasswordScreens'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const props: DocProp[] = [
  { name: 'Variant', values: 'Graphics Center Aligned, Image full screen, Simple, Simple boxed, Simple elevated', defaultValue: 'Simple' },
  { name: 'Device', values: 'Desktop 💻, Tablet 📲, Mobile 📱', defaultValue: 'Desktop 💻' },
]

/** Templates / New Password (Figma "New Password • Desktop" 43:9453). */
export default function NewPasswordPage() {
  const page = findPage(DOCS.newPassword)!
  const { prev, next } = neighbours(page)
  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Templates"
        title="New Password"
        lede="A recovery form that lets users set a new password after following the reset link."
        chips={['15 variants', 'Desktop, tablet & mobile', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="layouts">
        <h2 className="docs-h2" id="layouts">Layouts</h2>
        <p className="docs-p">Graphics, image and simple layouts for choosing a new password.</p>
        <DocExample code={layoutsSource} filename="TpbNewPasswordLayoutsExample.tsx" stack>
          <TpbNewPasswordLayoutsExample />
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="responsive">
        <h2 className="docs-h2" id="responsive">Responsive</h2>
        <p className="docs-p">Every layout ships at 1920 desktop, 768 tablet and 430 mobile, matching the Layout &amp; Grid breakpoints.</p>
        <TpbDevices
          desktop={<NewPasswordResponsive device="desktop" />}
          tablet={<NewPasswordResponsive device="tablet" />}
          mobile={<NewPasswordResponsive device="mobile" />}
        />
      </section>

      <section className="docs-section" aria-labelledby="figma-properties">
        <h2 className="docs-h2" id="figma-properties">Figma properties</h2>
        <DocPropsTable props={props} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source behind the live previews above. Copy the files into your project.</p>
        <DocSource
          label="New Password source"
          files={[
            { name: 'TpbNewPasswordScreens.tsx', path: 'docs/components/TpbNewPasswordScreens.tsx' },
            { name: 'TpbParts.tsx', path: 'docs/components/TpbParts.tsx' },
            { name: 'TpbResetScreens.tsx', path: 'docs/components/TpbResetScreens.tsx' },
            { name: 'TpbScreen.tsx', path: 'docs/components/TpbScreen.tsx' },
            { name: 'TpbScreen.css', path: 'docs/components/TpbScreen.css' },
            { name: 'TpbDevices.tsx', path: 'docs/components/TpbDevices.tsx' },
            { name: 'TpbDevices.css', path: 'docs/components/TpbDevices.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
