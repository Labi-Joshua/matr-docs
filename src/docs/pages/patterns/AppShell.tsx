import type { ReactNode } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp, DocSourceFile } from '../../components/DocBlocks'
import { AshNavItemExample } from '../../components/AshNavItemExample'
import navItemSource from '../../components/AshNavItemExample.tsx?raw'
import { AshPathNavItemExample } from '../../components/AshPathNavItemExample'
import pathNavItemSource from '../../components/AshPathNavItemExample.tsx?raw'
import { AshProgressRingExample } from '../../components/AshProgressRingExample'
import progressRingSource from '../../components/AshProgressRingExample.tsx?raw'
import { AshSearchFieldExample } from '../../components/AshSearchFieldExample'
import searchFieldSource from '../../components/AshSearchFieldExample.tsx?raw'
import { AshSidebarDrawerExample } from '../../components/AshSidebarDrawerExample'
import sidebarDrawerSource from '../../components/AshSidebarDrawerExample.tsx?raw'
import { AshSidebarExample } from '../../components/AshSidebarExample'
import sidebarSource from '../../components/AshSidebarExample.tsx?raw'
import { AshSupportCardExample } from '../../components/AshSupportCardExample'
import supportCardSource from '../../components/AshSupportCardExample.tsx?raw'
import { AshThemeSwitchExample } from '../../components/AshThemeSwitchExample'
import themeSwitchSource from '../../components/AshThemeSwitchExample.tsx?raw'
import { AshTopBarExample } from '../../components/AshTopBarExample'
import topBarSource from '../../components/AshTopBarExample.tsx?raw'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './AppShell.css'
import AppShellPartB from './AppShellPartB'

/** Component files (tsx + css) behind a live preview, for the Source tabs. */
const files = (...names: string[]): DocSourceFile[] =>
  names.flatMap((n) => [
    { name: `${n}.tsx`, path: `docs/components/${n}.tsx` },
    { name: `${n}.css`, path: `docs/components/${n}.css` },
  ])

function Section({
  id,
  title,
  lead,
  children,
  props,
  sources,
  label,
}: {
  id: string
  title: string
  lead: string
  children: ReactNode
  props: DocProp[]
  sources: DocSourceFile[]
  label: string
}) {
  return (
    <section className="docs-section" aria-labelledby={id}>
      <h2 id={id} className="docs-h2">{title}</h2>
      <p className="docs-p">{lead}</p>
      {children}
      <DocPropsTable props={props} />
      <h3 className="docs-h3 ash-page__source">Source</h3>
      <DocSource label={label} files={sources} />
    </section>
  )
}

/** Patterns / App Shell (Figma "App Shell • Desktop" 40:2265). Part A (intro + the first eight components) is written here;
 *  Part B (Icon Button … No Paths Card) lives in AppShellPartB.tsx. Section ids are listed in appShell.partA.toc.ts. */
export default function AppShellPage() {
  const page = findPage(DOCS.appShell)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Matr Studio Patterns"
        title="App Shell"
        lede="The Matr Studio learner app frame: sidebar navigation, top bar, profile and notifications. Every learner screen sits inside these parts, on desktop, tablet and mobile web."
        chips={['15 components', '70 variants', 'Light & dark']}
      />

      <Section
        id="sidebar"
        title="Sidebar"
        lead="App navigation. Expanded (desktop ≥1280), Rail (tablet 768–1279), Drawer (phone menu) and Drawer profile."
        label="Sidebar source"
        sources={files('AshSidebar', 'AshNavItem', 'AshPathNavItem', 'AshProgressRing', 'AshSupportCard', 'AshThemeSwitch', 'AshIcon')}
        props={[
          { name: 'Paths list', values: 'True, False', defaultValue: 'true' },
          { name: 'No paths card', values: 'True, False', defaultValue: 'false' },
          { name: 'Variant', values: 'Expanded, Rail, Drawer, Drawer profile', defaultValue: 'Expanded' },
        ]}
      >
        <DocExample code={sidebarSource} filename="AshSidebarExample.tsx">
          <AshSidebarExample />
        </DocExample>
        <DocExample code={sidebarDrawerSource} filename="AshSidebarDrawerExample.tsx">
          <AshSidebarDrawerExample />
        </DocExample>
      </Section>

      <Section
        id="top-bar"
        title="Top Bar"
        lead="Desktop: Breadcrumb, Search Field, Submit button, notifications, profile. Tablet: compact search. Mobile: menu, logo, search, notifications."
        label="Top Bar source"
        sources={files('AshTopBar', 'AshSearchField', 'AshIconButton', 'AshIcon')}
        props={[{ name: 'Device', values: 'Desktop, Tablet, Mobile', defaultValue: 'Desktop' }]}
      >
        <DocExample code={topBarSource} filename="AshTopBarExample.tsx" stack>
          <AshTopBarExample />
        </DocExample>
      </Section>

      <Section
        id="nav-item"
        title="Nav Item"
        lead="Sidebar navigation link. Default or Active (current page). Minimized is the icon-only version for the rail."
        label="Nav Item source"
        sources={files('AshNavItem', 'AshIcon')}
        props={[
          { name: 'Label', values: 'Text', defaultValue: 'Home' },
          { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
          { name: 'Count', values: 'True, False', defaultValue: 'false' },
          { name: 'State', values: 'Default, Active', defaultValue: 'Default' },
          { name: 'Minimized', values: 'False, True', defaultValue: 'False' },
        ]}
      >
        <DocExample code={navItemSource} filename="AshNavItemExample.tsx">
          <AshNavItemExample />
        </DocExample>
      </Section>

      <Section
        id="path-nav-item"
        title="Path Nav Item"
        lead="A learning path in the Your paths list, with lessons done and a progress ring."
        label="Path Nav Item source"
        sources={files('AshPathNavItem', 'AshProgressRing', 'AshIcon')}
        props={[
          { name: 'Label', values: 'Text', defaultValue: 'UI/UX Foundations' },
          { name: 'Meta', values: 'Text', defaultValue: 'Lesson 3 of 12 · 25%' },
          { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
          { name: 'Starred', values: 'True, False', defaultValue: 'true' },
          { name: 'Status', values: 'In progress, Not started, Completed', defaultValue: 'In progress' },
          { name: 'Minimized', values: 'False, True', defaultValue: 'False' },
        ]}
      >
        <DocExample code={pathNavItemSource} filename="AshPathNavItemExample.tsx">
          <AshPathNavItemExample />
        </DocExample>
      </Section>

      <Section
        id="progress-ring"
        title="Progress Ring"
        lead="Compact circular progress for a learning path in navigation."
        label="Progress Ring source"
        sources={files('AshProgressRing')}
        props={[{ name: 'Progress', values: '0%, 10%, 25%, 50%, 75%, 100%', defaultValue: '0%' }]}
      >
        <DocExample code={progressRingSource} filename="AshProgressRingExample.tsx">
          <AshProgressRingExample />
        </DocExample>
      </Section>

      <Section
        id="support-card"
        title="Support Card"
        lead="Sidebar footer card: Help centre, Settings, Theme Switch and Sign out."
        label="Support Card source"
        sources={files('AshSupportCard', 'AshNavItem', 'AshThemeSwitch', 'AshIcon')}
        props={[{ name: 'Minimized', values: 'False, True', defaultValue: 'False' }]}
      >
        <DocExample code={supportCardSource} filename="AshSupportCardExample.tsx">
          <AshSupportCardExample />
        </DocExample>
      </Section>

      <Section
        id="theme-switch"
        title="Theme Switch"
        lead="Dark / Light / System segmented switch."
        label="Theme Switch source"
        sources={[...files('AshThemeSwitch'), { name: 'ashTheme.ts', path: 'docs/components/ashTheme.ts' }]}
        props={[{ name: 'Value', values: 'Dark, Light, System', defaultValue: 'Dark' }]}
      >
        <DocExample code={themeSwitchSource} filename="AshThemeSwitchExample.tsx">
          <AshThemeSwitchExample />
        </DocExample>
      </Section>

      <Section
        id="search-field"
        title="Search Field"
        lead="Top-bar search. Field on desktop, Compact (icon only) on tablet and phone."
        label="Search Field source"
        sources={files('AshSearchField', 'AshIcon')}
        props={[
          { name: 'Placeholder', values: 'Text', defaultValue: 'Search paths and res…' },
          { name: 'Shortcut', values: 'True, False', defaultValue: 'true' },
          { name: 'Variant', values: 'Field, Compact', defaultValue: 'Field' },
        ]}
      >
        <DocExample code={searchFieldSource} filename="AshSearchFieldExample.tsx" stack>
          <AshSearchFieldExample />
        </DocExample>
      </Section>

      <AppShellPartB />

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
