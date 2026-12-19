import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { SwtCardExample } from '../../components/SwtCardExample'
import cardExampleSource from '../../components/SwtCardExample.tsx?raw'
import { SwtExample } from '../../components/SwtExample'
import exampleSource from '../../components/SwtExample.tsx?raw'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Switch.css'

/** Components / Actions & Forms / Switch (Figma "Switch • Desktop" 34:11561). Section ids are listed in switch.toc.ts. */
export default function SwitchDocsPage() {
  const page = findPage(DOCS.switch)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Actions & Forms"
        title="Switch"
        lede="Toggles between two states, such as enabling or disabling features, settings, or preferences."
        chips={['2 components', '82 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="switch">
        <h2 className="docs-h2" id="switch">Switch</h2>
        <p className="docs-p">
          Toggles between two states, such as enabling or disabling features, settings, or preferences.
        </p>
        <DocExample code={exampleSource} filename="SwtExample.tsx">
          <SwtExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Label', values: 'Text', defaultValue: 'Label' },
            { name: 'Sub Label', values: 'Text', defaultValue: 'Sub Label' },
            { name: 'Toggle', values: 'Off, On', defaultValue: 'Off' },
            { name: 'Size', values: '20, 24, 32', defaultValue: '20' },
            { name: 'State', values: 'Default, Focused, Disabled', defaultValue: 'Default' },
            { name: 'Switch Only', values: 'False, True', defaultValue: 'False' },
            { name: 'Label', values: 'True, False', defaultValue: 'True' },
            { name: 'Sub Label', values: 'False, True', defaultValue: 'False' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="switch-card">
        <h2 className="docs-h2" id="switch-card">Switch Card</h2>
        <p className="docs-p">A switch inside a clickable card, for settings with a short description.</p>
        <DocExample code={cardExampleSource} filename="SwtCardExample.tsx" stack>
          <SwtCardExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Label', values: 'Text', defaultValue: 'Label' },
            { name: 'Sublabel', values: 'Text', defaultValue: '(Sublabel)' },
            { name: 'Sublabel', values: 'True, False', defaultValue: 'true' },
            { name: 'Badge', values: 'True, False', defaultValue: 'true' },
            { name: 'Description', values: 'Text', defaultValue: 'Insert the cards des…' },
            { name: 'Lead Graphic', values: 'True, False', defaultValue: 'true' },
            { name: 'Icon Swap', values: 'Instance swap', defaultValue: '—' },
            { name: 'Toggle', values: 'False, True', defaultValue: 'False' },
            { name: 'State', values: 'Default, Hover, Toggled, Disabled', defaultValue: 'Default' },
            {
              name: 'Variant',
              values: 'Icon, Logo, Avatar, File Format, Credit Card, Country Flag, Brand Logos',
              defaultValue: 'Icon',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Switch and Switch Card used on this page, with the examples above. Copy the files into your project.</p>
        <DocSource
          label="Switch source"
          files={[
            { name: 'SwtExample.tsx', path: 'docs/components/SwtExample.tsx' },
            { name: 'SwtCardExample.tsx', path: 'docs/components/SwtCardExample.tsx' },
            { name: 'SwtSwitch.tsx', path: 'docs/components/SwtSwitch.tsx' },
            { name: 'SwtSwitchCard.tsx', path: 'docs/components/SwtSwitchCard.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
            { name: 'SwtSwitch.css', path: 'docs/components/SwtSwitch.css' },
            { name: 'SwtSwitchCard.css', path: 'docs/components/SwtSwitchCard.css' },
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
