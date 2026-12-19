import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { TpbDevices } from '../../components/TpbDevices'
import { TpbResetLayoutsExample } from '../../components/TpbResetLayoutsExample'
import layoutsSource from '../../components/TpbResetLayoutsExample.tsx?raw'
import { ResetPasswordResponsive } from '../../components/TpbResetScreens'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const props: DocProp[] = [
  { name: 'Variant', values: 'Full page w/Image, Full Page elevated, Full Page Graphics, Alert w/Image, Alert Simple, …', defaultValue: 'Alert Simple' },
  { name: 'Device', values: 'Desktop 💻, Mobile 📱, Tablet 📲', defaultValue: 'Desktop 💻' },
]

/** Templates / Reset Email Sent (Figma "Reset Email Sent • Desktop" 43:7054). */
export default function ResetEmailSentPage() {
  const page = findPage(DOCS.resetEmailSent)!
  const { prev, next } = neighbours(page)
  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Templates"
        title="Reset Email Sent"
        lede="Waiting period for the user to click the link sent to their email."
        chips={['18 variants', 'Desktop, tablet & mobile', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="layouts">
        <h2 className="docs-h2" id="layouts">Layouts</h2>
        <p className="docs-p">Full-page and alert layouts shown after a reset link is sent.</p>
        <DocExample code={layoutsSource} filename="TpbResetLayoutsExample.tsx" stack>
          <TpbResetLayoutsExample />
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="responsive">
        <h2 className="docs-h2" id="responsive">Responsive</h2>
        <p className="docs-p">Every layout ships at 1920 desktop, 768 tablet and 430 mobile, matching the Layout &amp; Grid breakpoints.</p>
        <TpbDevices
          desktop={<ResetPasswordResponsive device="desktop" />}
          tablet={<ResetPasswordResponsive device="tablet" />}
          mobile={<ResetPasswordResponsive device="mobile" />}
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
          label="Reset Email Sent source"
          files={[
            { name: 'TpbResetScreens.tsx', path: 'docs/components/TpbResetScreens.tsx' },
            { name: 'TpbParts.tsx', path: 'docs/components/TpbParts.tsx' },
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
