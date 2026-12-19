import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { TbsTabs } from '../../components/TbsTabs'
import type { TbsTabItem } from '../../components/TbsTabs'
import { TbsBoxIcon, TbsChartIcon, TbsInboxIcon, TbsListTodoIcon, TbsSettingsIcon, TbsUsersIcon } from '../../components/TbsIcons'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Tabs.css'

// Figma "Tabs • Desktop" (36:3950): the six example tabs (Inbox, Projects, Tasks, Analytics, Members with a count of 6, Settings).
const items: TbsTabItem[] = [
  { value: 'inbox', label: 'Inbox', icon: <TbsInboxIcon /> },
  { value: 'projects', label: 'Projects', icon: <TbsBoxIcon /> },
  { value: 'tasks', label: 'Tasks', icon: <TbsListTodoIcon /> },
  { value: 'analytics', label: 'Analytics', icon: <TbsChartIcon /> },
  { value: 'members', label: 'Members', icon: <TbsUsersIcon />, count: 6 },
  { value: 'settings', label: 'Settings', icon: <TbsSettingsIcon /> },
]

const variantProp = {
  name: 'Variant',
  values: 'Box, Neutral, Primary Soft, Primary Strong, Underlined, Underlined alt',
  defaultValue: 'Underlined',
}

// Usage code, as in the design's collapsed code panels (9 lines each).
const horizontalCode = [
  'import { TabsHorizontal } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <TabsHorizontal',
  '      variant="underlined"',
  '    />',
  '  );',
  '}',
].join('\n')

const verticalCode = [
  'import { TabsVertical } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <TabsVertical',
  '      variant="underlined"',
  '    />',
  '  );',
  '}',
].join('\n')

/** Components / Navigation / Tabs. Section ids are listed in tabs.toc.ts. */
export default function TabsPage() {
  const page = findPage(DOCS.tabs)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Navigation"
        title="Tabs"
        lede="Organizes related content into separate, easily switchable sections for better usability."
        chips={['2 components', '12 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="tabs-horizontal">
        <h2 className="docs-h2" id="tabs-horizontal">Tabs / Horizontal</h2>
        <p className="docs-p">Six styles, from boxed to underlined.</p>
        <DocExample code={horizontalCode} filename="TabsHorizontal.tsx" stack>
          <TbsTabs label="Horizontal tabs, Box" variant="box" items={items} />
          <TbsTabs label="Horizontal tabs, Neutral" variant="neutral" items={items} />
        </DocExample>
        <DocPropsTable props={[variantProp]} />
      </section>

      <section className="docs-section" aria-labelledby="tabs-vertical">
        <h2 className="docs-h2" id="tabs-vertical">Tabs / Vertical</h2>
        <p className="docs-p">The same six styles, stacked for side navigation.</p>
        <DocExample code={verticalCode} filename="TabsVertical.tsx">
          <div className="tbs-demo">
            <TbsTabs label="Vertical tabs, Box" variant="box" orientation="vertical" items={items} />
          </div>
          <div className="tbs-demo">
            <TbsTabs label="Vertical tabs, Neutral" variant="neutral" orientation="vertical" items={items} />
          </div>
          <div className="tbs-demo">
            <TbsTabs label="Vertical tabs, Primary Soft" variant="primary-soft" orientation="vertical" items={items} />
          </div>
          <div className="tbs-demo">
            <TbsTabs label="Vertical tabs, Primary Strong" variant="primary-strong" orientation="vertical" items={items} />
          </div>
        </DocExample>
        <DocPropsTable props={[variantProp]} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Tabs used on this page. Copy the files into your project.</p>
        <DocSource
          label="Tabs source"
          files={[
            { name: 'TbsTabs.tsx', path: 'docs/components/TbsTabs.tsx' },
            { name: 'TbsTabs.css', path: 'docs/components/TbsTabs.css' },
            { name: 'TbsIcons.tsx', path: 'docs/components/TbsIcons.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
