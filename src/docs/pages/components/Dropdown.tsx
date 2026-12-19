import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { DrpGroup, DrpItem, DrpMenu } from '../../components/DrpMenu'
import { PageFooter } from '../../components/PageFooter'
import { SelIntro } from '../../components/SelIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

// Each example below is a complete, runnable component; the code shown under its preview is its source.
// (Drop the file next to DrpMenu.tsx to run it.)

const categories = [
  { label: 'Category 1', items: ['Dropdown A', 'Dropdown B', 'Dropdown C'] },
  { label: 'Category 2', items: ['Dropdown A', 'Dropdown B'] },
  { label: 'Category 3', items: ['Dropdown A', 'Dropdown B'] },
]

function DropdownExample() {
  return (
    <>
      <DrpMenu label="Simple menu">
        <DrpGroup>
          {Array.from({ length: 7 }, (_, i) => (
            <DrpItem key={i} label="Label" />
          ))}
        </DrpGroup>
      </DrpMenu>
      <DrpMenu label="Categorized menu">
        {categories.map((c) => (
          <DrpGroup key={c.label} label={c.label}>
            {c.items.map((item) => (
              <DrpItem key={item} label={item} />
            ))}
          </DrpGroup>
        ))}
      </DrpMenu>
    </>
  )
}

const dropdownCode = `import { DrpGroup, DrpItem, DrpMenu } from "./DrpMenu";

const categories = [
  { label: "Category 1", items: ["Dropdown A", "Dropdown B", "Dropdown C"] },
  { label: "Category 2", items: ["Dropdown A", "Dropdown B"] },
  { label: "Category 3", items: ["Dropdown A", "Dropdown B"] },
];

export function DropdownExample() {
  return (
    <>
      <DrpMenu label="Simple menu">
        <DrpGroup>
          {Array.from({ length: 7 }, (_, i) => (
            <DrpItem key={i} label="Label" />
          ))}
        </DrpGroup>
      </DrpMenu>
      <DrpMenu label="Categorized menu">
        {categories.map((c) => (
          <DrpGroup key={c.label} label={c.label}>
            {c.items.map((item) => (
              <DrpItem key={item} label={item} />
            ))}
          </DrpGroup>
        ))}
      </DrpMenu>
    </>
  );
}
`

function DropdownItemExample() {
  return (
    <>
      <div style={{ width: 350, maxWidth: '100%' }}>
        <DrpItem role="button" label="Label" secondaryLabel="Sub Label" />
      </div>
      <div style={{ width: 350, maxWidth: '100%' }}>
        <DrpItem role="button" label="Label" secondaryLabel="Sub Label" state="hover" />
      </div>
    </>
  )
}

const dropdownItemCode = `import { DrpItem } from "./DrpMenu";

export function DropdownItemExample() {
  return (
    <>
      <div style={{ width: 350, maxWidth: "100%" }}>
        <DrpItem role="button" label="Label" secondaryLabel="Sub Label" />
      </div>
      <div style={{ width: 350, maxWidth: "100%" }}>
        <DrpItem role="button" label="Label" secondaryLabel="Sub Label" state="hover" />
      </div>
    </>
  );
}
`

/** Components / Actions & Forms / Dropdown (Figma "Dropdown • Desktop" 31:8832). Section ids are in dropdown.toc.ts. */
export default function DropdownPage() {
  const page = findPage(DOCS.dropdown)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SelIntro
        title="Dropdown"
        lede="A collapsible menu that allows users to choose from multiple options within a compact space."
        chips={['2 components', '67 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="dropdown">
        <h2 className="docs-h2" id="dropdown">Dropdown</h2>
        <p className="docs-p">
          A collapsible menu that allows users to choose from multiple options within a compact space.
        </p>
        <DocExample code={dropdownCode} filename="DropdownExample.tsx" stack>
          <DropdownExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Slot', values: 'Slot', defaultValue: '—' },
            {
              name: 'Type',
              values: 'Placeholder - Simple, Placeholder - Categorized, Placeholder - Switches, 👤 User Profile…',
              defaultValue: 'Placeholder - Simple',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="dropdown-item">
        <h2 className="docs-h2" id="dropdown-item">Dropdown Item</h2>
        <p className="docs-p">
          A single selectable option within a list that triggers an action or updates a value when clicked.
        </p>
        <DocExample code={dropdownItemCode} filename="DropdownItemExample.tsx" stack>
          <DropdownItemExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Primary Label', values: 'Text', defaultValue: 'Label' },
            { name: 'Secondary Label Text', values: 'Text', defaultValue: 'Sub Label' },
            { name: 'Leading Icon Swap', values: 'Instance swap', defaultValue: '—' },
            { name: 'Leading Icon', values: 'True, False', defaultValue: 'false' },
            { name: 'Secondary Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Trailing Icon', values: 'True, False', defaultValue: 'false' },
            { name: 'Trailing Icon Swap', values: 'Instance swap', defaultValue: '—' },
            { name: 'Badge', values: 'True, False', defaultValue: 'false' },
            { name: 'Avatar', values: 'True, False', defaultValue: 'false' },
            { name: 'Header label', values: 'Text', defaultValue: 'Primary' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the Dropdown menu, group and item components used on this page. Copy the files into
          your project; the styles are written against the theme variables in <code>tokens.css</code>.
        </p>
        <DocSource
          label="Dropdown source"
          files={[
            { name: 'DrpMenu.tsx', path: 'docs/components/DrpMenu.tsx' },
            { name: 'DrpMenu.css', path: 'docs/components/DrpMenu.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
