import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { TpbDevices } from '../../components/TpbDevices'
import { TpbOnboardingLayoutsExample } from '../../components/TpbOnboardingLayoutsExample'
import layoutsSource from '../../components/TpbOnboardingLayoutsExample.tsx?raw'
import { OnboardingResponsive } from '../../components/TpbOnboardingScreens'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const props: DocProp[] = [
  { name: 'Variant', values: 'Dialog, Image on right, Image on left, Simple, Simple with logo on top, Illustration', defaultValue: 'Dialog' },
  { name: 'Step', values: 'Step 1, Step 2, Step 3, Step 4', defaultValue: 'Step 1' },
  { name: 'Device', values: 'Desktop 💻, Tablet 📲, Mobile 📱', defaultValue: 'Desktop 💻' },
]

/** Templates / Onboarding (Figma "Onboarding • Desktop" 43:11224). */
export default function TemplateOnboardingPage() {
  const page = findPage(DOCS.onboarding)!
  const { prev, next } = neighbours(page)
  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Templates"
        title="Onboarding"
        lede="Ready-to-use onboarding blocks to create smooth, guided setup experiences in minutes."
        chips={['57 variants', 'Desktop, tablet & mobile', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="layouts">
        <h2 className="docs-h2" id="layouts">Layouts</h2>
        <p className="docs-p">Dialog, image and simple layouts across four steps.</p>
        <DocExample code={layoutsSource} filename="TpbOnboardingLayoutsExample.tsx" stack>
          <TpbOnboardingLayoutsExample />
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="responsive">
        <h2 className="docs-h2" id="responsive">Responsive</h2>
        <p className="docs-p">Every layout ships at 1920 desktop, 768 tablet and 430 mobile, matching the Layout &amp; Grid breakpoints.</p>
        <TpbDevices
          desktop={<OnboardingResponsive device="desktop" />}
          tablet={<OnboardingResponsive device="tablet" />}
          mobile={<OnboardingResponsive device="mobile" />}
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
          label="Onboarding source"
          files={[
            { name: 'TpbOnboardingScreens.tsx', path: 'docs/components/TpbOnboardingScreens.tsx' },
            { name: 'TpbParts.tsx', path: 'docs/components/TpbParts.tsx' },
            { name: 'tpbData.ts', path: 'docs/components/tpbData.ts' },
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
