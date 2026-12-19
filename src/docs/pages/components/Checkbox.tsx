import { ChkCard } from '../../components/ChkCard'
import { ChkCheckbox } from '../../components/ChkCheckbox'
import { ChkGroup } from '../../components/ChkGroup'
import { ChkMeta } from '../../components/ChkMeta'
import { ChkPropsTable } from '../../components/ChkPropsTable'
import type { ChkProp } from '../../components/ChkPropsTable'
import { DocExample, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import './Checkbox.css'
import '../DocsPage.css'

const checkboxCode = [
  "import { ChkCheckbox } from \"./ChkCheckbox\";",
  "",
  "export function Example() {",
  "  return (",
  "    <>",
  "      <ChkCheckbox label=\"Label\" defaultChecked />",
  "      <ChkCheckbox label=\"Label\" />",
  "    </>",
  "  );",
  "}",
].join('\n')

const groupCode = [
  "import { ChkCheckbox } from \"./ChkCheckbox\";",
  "import { ChkGroup } from \"./ChkGroup\";",
  "",
  "const notifications = [",
  "  \"Email notifications\",",
  "  \"Weekly summary\",",
  "  \"SMS alerts\",",
  "  \"Marketing emails\",",
  "  \"Billing updates\",",
  "  \"Feature announcements\",",
  "  \"System downtime alerts\",",
  "];",
  "",
  "export function Example() {",
  "  return (",
  "    <ChkGroup label=\"Notification Preferences\" hint=\"Choose how you want to stay informed.\">",
  "      {notifications.map((option) => (",
  "        <ChkCheckbox key={option} label={option} weight=\"regular\" />",
  "      ))}",
  "    </ChkGroup>",
  "  );",
  "}",
].join('\n')

const cardCode = [
  "import { ChkCard } from \"./ChkCard\";",
  "",
  "export function Example() {",
  "  return (",
  "    <>",
  "      <ChkCard",
  "        label=\"Label\"",
  "        sublabel=\"(Sublabel)\"",
  "        badge=\"New\"",
  "        description=\"Insert the cards description here.\"",
  "      />",
  "      <ChkCard",
  "        label=\"Label\"",
  "        sublabel=\"(Sublabel)\"",
  "        badge=\"New\"",
  "        description=\"Insert the cards description here.\"",
  "        defaultChecked",
  "      />",
  "    </>",
  "  );",
  "}",
].join('\n')

const checkboxProps: ChkProp[] = [
  { name: 'Label', values: 'Text', defaultValue: 'Label' },
  { name: 'Sub Label', values: 'Text', defaultValue: 'Insert description' },
  { name: 'Checked', values: 'True, False', defaultValue: 'False' },
  { name: 'Size', values: '16, 20, 24', defaultValue: '20' },
  { name: 'State', values: 'Default, Focused, Disabled', defaultValue: 'Default' },
  { name: 'Checkbox Only', values: 'False, True', defaultValue: 'False' },
  { name: 'Label', values: 'False, True', defaultValue: 'True' },
  { name: 'Sub Label', values: 'False, True', defaultValue: 'False' },
  { name: 'Indeterminate', values: 'False, True', defaultValue: 'False' },
]

const groupProps: ChkProp[] = [
  { name: 'Label', values: 'True, False', defaultValue: 'true' },
  { name: 'Label Text', values: 'Text', defaultValue: 'Menu Header' },
  { name: 'Hint', values: 'True, False', defaultValue: 'true' },
  { name: 'Hint Text', values: 'Text', defaultValue: 'This is a small hint.' },
  { name: 'Slot', values: 'Slot', defaultValue: '—' },
  {
    name: 'Variants',
    values: 'Placeholder - Vertical Groups, Placeholder - Horizontal Groups, 🛎️ Notification Prefere…',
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
  { name: 'Checked', values: 'False, True', defaultValue: 'False' },
  { name: 'State', values: 'Default, Hover, Checked, Disabled', defaultValue: 'Default' },
  { name: 'Variant', values: 'Icon, Logo, Avatar, File Format, Credit Card, Country Flag, Brand Logos', defaultValue: 'Icon' },
]

const notifications = [
  'Email notifications',
  'Weekly summary',
  'SMS alerts',
  'Marketing emails',
  'Billing updates',
  'Feature announcements',
  'System downtime alerts',
]

const permissions = [
  'Create / Delete projects',
  'View dashboard',
  'Access API keys',
  'Assign / Manage user roles',
  'Export / Import data',
  'Manage integrations',
  'Approve requests',
]

/** Components / Actions & Forms / Checkbox (Figma "Checkbox • Desktop" 34:7535). Section ids are listed in checkbox.toc.ts. */
export default function CheckboxPage() {
  const page = findPage(DOCS.checkbox)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Checkbox</h1>
        <p className="docs-lede">
          Allows users to select multiple options from a list, often used for preferences or forms.
        </p>
        <ChkMeta items={['3 components', '99 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="checkbox">
        <h2 className="docs-h2" id="checkbox">Checkbox</h2>
        <p className="docs-p">
          Allows users to select multiple options from a list, often used for preferences or forms.
        </p>
        <DocExample code={checkboxCode} filename="Checkbox.tsx">
          <ChkCheckbox label="Label" defaultChecked />
          <ChkCheckbox label="Label" />
        </DocExample>
        <ChkPropsTable props={checkboxProps} />
      </section>

      <section className="docs-section" aria-labelledby="checkbox-group">
        <h2 className="docs-h2" id="checkbox-group">Checkbox Group</h2>
        <p className="docs-p">
          Different groups of checkboxes letting users pick several options or choices in a form.
        </p>
        <DocExample code={groupCode} filename="CheckboxGroup.tsx">
          <ChkGroup label="Menu Header" hint="This is a small hint.">
            {['Label', 'Label', 'Label'].map((l, i) => (
              <ChkCheckbox key={i} label={l} weight="regular" />
            ))}
          </ChkGroup>
          <ChkGroup label="Menu Header" hint="This is a small hint." direction="horizontal">
            {['Label', 'Label', 'Label'].map((l, i) => (
              <ChkCheckbox key={i} label={l} weight="regular" />
            ))}
          </ChkGroup>
          <ChkGroup label="Notification Preferences" hint="Choose how you want to stay informed.">
            {notifications.map((l) => (
              <ChkCheckbox key={l} label={l} weight="regular" />
            ))}
          </ChkGroup>
          <ChkGroup label="Manage Permissions & Roles" hint="Control what this role can access.">
            {permissions.map((l) => (
              <ChkCheckbox key={l} label={l} weight="regular" />
            ))}
          </ChkGroup>
        </DocExample>
        <ChkPropsTable props={groupProps} />
      </section>

      <section className="docs-section" aria-labelledby="checkbox-card">
        <h2 className="docs-h2" id="checkbox-card">Checkbox Card</h2>
        <p className="docs-p">
          Visual, touch-friendly tiles that combine a checkbox with a clickable container for easier selection.
        </p>
        <DocExample code={cardCode} filename="CheckboxCard.tsx" stack>
          <ChkCard label="Label" sublabel="(Sublabel)" badge="New" description="Insert the cards description here." />
          <ChkCard label="Label" sublabel="(Sublabel)" badge="New" description="Insert the cards description here." defaultChecked />
        </DocExample>
        <ChkPropsTable props={cardProps} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the components used on this page. Copy the files into your project.</p>
        <DocSource
          label="Checkbox source"
          files={[
            { name: 'ChkCheckbox.tsx', path: 'docs/components/ChkCheckbox.tsx' },
            { name: 'ChkGroup.tsx', path: 'docs/components/ChkGroup.tsx' },
            { name: 'ChkCard.tsx', path: 'docs/components/ChkCard.tsx' },
            { name: 'ChkIcons.tsx', path: 'docs/components/ChkIcons.tsx' },
            { name: 'ChkCheckbox.css', path: 'docs/components/ChkCheckbox.css' },
            { name: 'ChkGroup.css', path: 'docs/components/ChkGroup.css' },
            { name: 'ChkCard.css', path: 'docs/components/ChkCard.css' },
            // The CSS is written against the theme variables in tokens.css, so load it too.
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
