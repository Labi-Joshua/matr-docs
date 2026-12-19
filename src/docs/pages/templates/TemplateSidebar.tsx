import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { TpbSidebarFooterExample } from '../../components/TpbSidebarFooterExample'
import footerSource from '../../components/TpbSidebarFooterExample.tsx?raw'
import { TpbSidebarHeaderExample } from '../../components/TpbSidebarHeaderExample'
import headerSource from '../../components/TpbSidebarHeaderExample.tsx?raw'
import { TpbSidebarLayoutsExample } from '../../components/TpbSidebarLayoutsExample'
import layoutsSource from '../../components/TpbSidebarLayoutsExample.tsx?raw'
import { TpbSidebarMenuHeaderExample } from '../../components/TpbSidebarMenuHeaderExample'
import menuHeaderSource from '../../components/TpbSidebarMenuHeaderExample.tsx?raw'
import { TpbSidebarMenuItemsExample } from '../../components/TpbSidebarMenuItemsExample'
import menuItemsSource from '../../components/TpbSidebarMenuItemsExample.tsx?raw'
import { TpbSidebarUtilityCardsExample } from '../../components/TpbSidebarUtilityCardsExample'
import utilityCardsSource from '../../components/TpbSidebarUtilityCardsExample.tsx?raw'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const sidebarProps: DocProp[] = [
  { name: 'Sidebar', values: 'Analytics, Calendar, Cloud Storage, CRM Workspace, Documentation, Documentation alt, Pro…', defaultValue: 'CRM Workspace' },
  { name: 'Minimized', values: 'False, True', defaultValue: 'False' },
]
const utilityProps: DocProp[] = [
  { name: 'Variant', values: 'App store, Copyright text, Credit, Discount, Refer a Friend Code, Refer a Friend Credit,…', defaultValue: 'Trial 1' },
]
const itemProps: DocProp[] = [
  { name: 'Lead', values: 'True, False', defaultValue: 'true' },
  { name: 'Trial', values: 'True, False', defaultValue: 'true' },
  { name: 'Badge', values: 'True, False', defaultValue: 'true' },
  { name: 'Lead Icon', values: 'Instance swap', defaultValue: '—' },
  { name: 'Trial icon', values: 'Instance swap', defaultValue: '—' },
  { name: 'Variant', values: 'Neutral 🤍, Accent 🟣, Strong 💜', defaultValue: 'Neutral 🤍' },
  { name: 'State', values: 'Default, Hover, Active', defaultValue: 'Default' },
  { name: 'Minimized', values: 'False, True', defaultValue: 'False' },
]
const headerProps: DocProp[] = [
  { name: 'Variant', values: 'Workspace with email, Workspace with ellipsis, Workspace with plus button, workspace wit…', defaultValue: 'Workspace with email' },
  { name: 'Status', values: 'Default, Hover', defaultValue: 'Default' },
  { name: 'Minimized', values: 'False, True', defaultValue: 'False' },
]
const footerProps: DocProp[] = [
  { name: 'Variant', values: 'Avatar VoiceChannel, Avatar with Email, Avatar with Name, Avatar with Status', defaultValue: 'Avatar with Email' },
  { name: 'Status', values: 'Default, Hover', defaultValue: 'Default' },
  { name: 'Minimized', values: 'False, True', defaultValue: 'False' },
]
const menuHeaderProps: DocProp[] = [
  { name: 'Lead Icon', values: 'True, False', defaultValue: 'true' },
  { name: 'Label', values: 'Text', defaultValue: 'Header' },
  { name: 'Plus', values: 'True, False', defaultValue: 'true' },
  { name: 'Chevron', values: 'True, False', defaultValue: 'true' },
  { name: 'Ellipsis', values: 'True, False', defaultValue: 'true' },
  { name: 'Trail Icons', values: 'True, False', defaultValue: 'true' },
  { name: 'Font', values: 'Normal Case, Capitalized, Prominent', defaultValue: 'Capitalized' },
]

function Part({ id, title, lead, code, filename, props, children }: { id: string; title: string; lead: string; code: string; filename: string; props: DocProp[]; children: React.ReactNode }) {
  return (
    <section className="docs-section" aria-labelledby={id}>
      <h2 className="docs-h2" id={id}>{title}</h2>
      <p className="docs-p">{lead}</p>
      <DocExample code={code} filename={filename}>{children}</DocExample>
      <DocPropsTable props={props} />
    </section>
  )
}

/** Templates / Sidebar (Figma "Sidebar • Desktop" 43:15751). */
export default function TemplateSidebarPage() {
  const page = findPage(DOCS.sidebar)!
  const { prev, next } = neighbours(page)
  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Templates"
        title="Sidebar"
        lede="A vertical navigation panel providing quick access to different sections or features."
        chips={['119 variants', 'Desktop, tablet & mobile', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="layouts">
        <h2 className="docs-h2" id="layouts">Layouts</h2>
        <p className="docs-p">Full sidebar layouts for analytics, calendar, storage, CRM and documentation apps, expanded or minimized.</p>
        <DocExample code={layoutsSource} filename="TpbSidebarLayoutsExample.tsx" stack>
          <TpbSidebarLayoutsExample />
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="figma-properties">
        <h2 className="docs-h2" id="figma-properties">Figma properties</h2>
        <DocPropsTable props={sidebarProps} />
      </section>

      <Part id="sidebar-utility-cards" title="Sidebar / Utility Cards" lead="A compact block for secondary information, promotions or status inside the sidebar." code={utilityCardsSource} filename="TpbSidebarUtilityCardsExample.tsx" props={utilityProps}>
        <TpbSidebarUtilityCardsExample />
      </Part>
      <Part id="sidebar-menu-items" title="Sidebar / Menu Items" lead="A selectable link within a navigation group." code={menuItemsSource} filename="TpbSidebarMenuItemsExample.tsx" props={itemProps}>
        <TpbSidebarMenuItemsExample />
      </Part>
      <Part id="sidebar-header" title="Sidebar / Header" lead="Identity, workspace switching or global search at the top of the sidebar." code={headerSource} filename="TpbSidebarHeaderExample.tsx" props={headerProps}>
        <TpbSidebarHeaderExample />
      </Part>
      <Part id="sidebar-footer" title="Sidebar / Footer" lead="Account and status at the base of the sidebar." code={footerSource} filename="TpbSidebarFooterExample.tsx" props={footerProps}>
        <TpbSidebarFooterExample />
      </Part>
      <Part id="sidebar-menu-header" title="Sidebar / Menu Header" lead="Labels and collapses a navigation group." code={menuHeaderSource} filename="TpbSidebarMenuHeaderExample.tsx" props={menuHeaderProps}>
        <TpbSidebarMenuHeaderExample />
      </Part>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source behind the live previews above. Copy the files into your project.</p>
        <DocSource
          label="Sidebar source"
          files={[
            { name: 'TpbSidebarKit.tsx', path: 'docs/components/TpbSidebarKit.tsx' },
            { name: 'TpbSidebarKit.css', path: 'docs/components/TpbSidebarKit.css' },
            { name: 'TpbSidebarScreens.tsx', path: 'docs/components/TpbSidebarScreens.tsx' },
            { name: 'TpbScreen.tsx', path: 'docs/components/TpbScreen.tsx' },
            { name: 'TpbScreen.css', path: 'docs/components/TpbScreen.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
