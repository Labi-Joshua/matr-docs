import { useState } from 'react'
import { ChkMeta } from '../../components/ChkMeta'
import { ChkPropsTable } from '../../components/ChkPropsTable'
import type { ChkProp } from '../../components/ChkPropsTable'
import { DocExample, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { RadCard } from '../../components/RadCard'
import { RadGroup } from '../../components/RadGroup'
import { RadRadio } from '../../components/RadRadio'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import './RadioButton.css'
import '../DocsPage.css'

const radioCode = [
  "import { useState } from \"react\";",
  "import { RadRadio } from \"./RadRadio\";",
  "",
  "export function Example() {",
  "  const [value, setValue] = useState<\"a\" | \"b\">(\"a\");",
  "  return (",
  "    <>",
  "      <RadRadio",
  "        name=\"radio-pair\"",
  "        label=\"Label\"",
  "        selected={value === \"a\"}",
  "        onChange={(on) => on && setValue(\"a\")}",
  "      />",
  "      <RadRadio",
  "        name=\"radio-pair\"",
  "        label=\"Label\"",
  "        selected={value === \"b\"}",
  "        onChange={(on) => on && setValue(\"b\")}",
  "      />",
  "    </>",
  "  );",
  "}",
].join('\n')

const groupCode = [
  "import { RadGroup } from \"./RadGroup\";",
  "import { RadRadio } from \"./RadRadio\";",
  "",
  "const roles = [\"Can view\", \"Can edit\", \"Admin\", \"Contributor\", \"Owner\", \"Manager\", \"Guest\"];",
  "",
  "export function Example() {",
  "  return (",
  "    <RadGroup label=\"Assign Role\" hint=\"Roles determine access to features and actions.\">",
  "      {roles.map((role) => (",
  "        <RadRadio key={role} value={role} label={role} weight=\"regular\" />",
  "      ))}",
  "    </RadGroup>",
  "  );",
  "}",
].join('\n')

const cardCode = [
  "import { RadCard } from \"./RadCard\";",
  "import { RadGroup } from \"./RadGroup\";",
  "",
  "export function Example() {",
  "  return (",
  "    <RadGroup defaultValue=\"b\">",
  "      <RadCard",
  "        value=\"a\"",
  "        label=\"Label\"",
  "        sublabel=\"(Sublabel)\"",
  "        badge=\"New\"",
  "        description=\"Insert the cards description here.\"",
  "      />",
  "      <RadCard",
  "        value=\"b\"",
  "        label=\"Label\"",
  "        sublabel=\"(Sublabel)\"",
  "        badge=\"New\"",
  "        description=\"Insert the cards description here.\"",
  "      />",
  "    </RadGroup>",
  "  );",
  "}",
].join('\n')

const radioProps: ChkProp[] = [
  { name: 'Label Text', values: 'Text', defaultValue: 'Label' },
  { name: 'Sub Label Text', values: 'Text', defaultValue: 'Sub Label' },
  { name: 'Selected', values: 'True, False', defaultValue: 'False' },
  { name: 'Size', values: '16, 20, 24', defaultValue: '20' },
  { name: 'State', values: 'Default, Focused, Disabled', defaultValue: 'Default' },
  { name: 'Radio Only', values: 'False, True', defaultValue: 'False' },
  { name: 'Label', values: 'False, True', defaultValue: 'True' },
  { name: 'Sub Label', values: 'False, True', defaultValue: 'False' },
]

const groupProps: ChkProp[] = [
  { name: 'Label', values: 'True, False', defaultValue: 'true' },
  { name: 'Label Text', values: 'Text', defaultValue: 'Label' },
  { name: 'Hint', values: 'True, False', defaultValue: 'true' },
  { name: 'Hint Text', values: 'Text', defaultValue: 'This is a hint.' },
  { name: 'Slot', values: 'Slot', defaultValue: '—' },
  {
    name: 'Variants',
    values: 'Placeholder - Vertical Groups, Placeholder - Horizontal Groups, 👤 Assign Role, 💾 Save …',
    defaultValue: 'Placeholder - Vertic…',
  },
]

const cardProps: ChkProp[] = [
  { name: 'Label', values: 'Text', defaultValue: 'Label' },
  { name: 'Sublabel', values: 'Text', defaultValue: '(Sublabel)' },
  { name: 'Sublabel', values: 'True, False', defaultValue: 'true' },
  { name: 'Badge', values: 'True, False', defaultValue: 'true' },
  { name: 'Description', values: 'Text', defaultValue: 'Insert the cards des…' },
  { name: 'Lead Graphic', values: 'True, False', defaultValue: 'true' },
  { name: 'Icon Swap', values: 'Instance swap', defaultValue: '—' },
  { name: 'Selected', values: 'False, True', defaultValue: 'False' },
  { name: 'State', values: 'Default, Hover, Selected, Disabled', defaultValue: 'Default' },
  { name: 'Variant', values: 'Icon, Logo, Avatar, File Format, Credit Card, Country Flag, Brand Logos', defaultValue: 'Icon' },
]

const abc = ['Option A', 'Option B', 'Option C']
const roles = ['Can view', 'Can edit', 'Admin', 'Contributor', 'Owner', 'Manager', 'Guest']
const autosave = [
  'Auto save',
  'Save instantly',
  'Save every 10 seconds',
  'Save every minute',
  'Save on exit',
  'Manual save only',
  'Disable auto-save',
]

/** Two standalone radios that behave as one pair: choosing one deselects the other. */
function RadioPair() {
  const [value, setValue] = useState<'a' | 'b'>('a')
  return (
    <>
      <RadRadio name="radio-pair" label="Label" selected={value === 'a'} onChange={(on) => on && setValue('a')} />
      <RadRadio name="radio-pair" label="Label" selected={value === 'b'} onChange={(on) => on && setValue('b')} />
    </>
  )
}

/** Components / Actions & Forms / Radio Button (Figma "Radio Button • Desktop" 34:9810). Section ids are in radioButton.toc.ts. */
export default function RadioButtonPage() {
  const page = findPage(DOCS.radioButton)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Radio Button</h1>
        <p className="docs-lede">
          Allows users to select only one option from a set of mutually exclusive choices in a form.
        </p>
        <ChkMeta items={['3 components', '90 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="radio">
        <h2 className="docs-h2" id="radio">Radio</h2>
        <p className="docs-p">
          Allows users to select only one option from a set of mutually exclusive choices in a form.
        </p>
        <DocExample code={radioCode} filename="Radio.tsx">
          <RadioPair />
        </DocExample>
        <ChkPropsTable props={radioProps} />
      </section>

      <section className="docs-section" aria-labelledby="radio-group">
        <h2 className="docs-h2" id="radio-group">Radio Group</h2>
        <p className="docs-p">Different groups of radios letting users pick one option in a form.</p>
        <DocExample code={groupCode} filename="RadioGroup.tsx">
          <RadGroup label="Label" hint="This is a hint.">
            {abc.map((o) => (
              <RadRadio key={o} value={o} label={o} weight="regular" />
            ))}
          </RadGroup>
          <RadGroup label="Label" hint="This is a hint." direction="horizontal">
            {abc.map((o) => (
              <RadRadio key={o} value={o} label={o} weight="regular" />
            ))}
          </RadGroup>
          <RadGroup label="Assign Role" hint="Roles determine access to features and actions.">
            {roles.map((o) => (
              <RadRadio key={o} value={o} label={o} weight="regular" />
            ))}
          </RadGroup>
          <RadGroup label="Auto-Save Behavior" hint="Control how your drafts and changes are saved.">
            {autosave.map((o) => (
              <RadRadio key={o} value={o} label={o} weight="regular" />
            ))}
          </RadGroup>
        </DocExample>
        <ChkPropsTable props={groupProps} />
      </section>

      <section className="docs-section" aria-labelledby="radio-card">
        <h2 className="docs-h2" id="radio-card">Radio Card</h2>
        <p className="docs-p">
          A larger, clickable card for choosing one option, with an icon, logo, avatar or flag.
        </p>
        <DocExample code={cardCode} filename="RadioCard.tsx" stack>
          <div className="radpage-cards">
            <RadGroup defaultValue="b">
              <RadCard value="a" label="Label" sublabel="(Sublabel)" badge="New" description="Insert the cards description here." />
              <RadCard value="b" label="Label" sublabel="(Sublabel)" badge="New" description="Insert the cards description here." />
            </RadGroup>
          </div>
        </DocExample>
        <ChkPropsTable props={cardProps} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the components used on this page. Copy the files into your project.</p>
        <DocSource
          label="Radio Button source"
          files={[
            { name: 'RadRadio.tsx', path: 'docs/components/RadRadio.tsx' },
            { name: 'RadGroup.tsx', path: 'docs/components/RadGroup.tsx' },
            { name: 'RadCard.tsx', path: 'docs/components/RadCard.tsx' },
            { name: 'radContext.ts', path: 'docs/components/radContext.ts' },
            { name: 'ChkGroup.tsx', path: 'docs/components/ChkGroup.tsx' },
            { name: 'ChkIcons.tsx', path: 'docs/components/ChkIcons.tsx' },
            { name: 'RadRadio.css', path: 'docs/components/RadRadio.css' },
            { name: 'RadCard.css', path: 'docs/components/RadCard.css' },
            { name: 'ChkGroup.css', path: 'docs/components/ChkGroup.css' },
            // The CSS is written against the theme variables in tokens.css, so load it too.
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
