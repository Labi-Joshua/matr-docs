import { DOCS, docsPath } from './paths'
import type { DocsSection } from './paths'

// The docs sidebar, exactly as in Figma "Docs / Sidebar" (26:3137). Every page lives at /docs/<section>/<slug>
// (see paths.ts); the slug is the sidebar title in kebab-case.

export const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export interface DocsPageMeta {
  title: string
  slug: string
  path: string
  section: DocsSection
  group: string
  isNew?: boolean
}

export interface DocsGroup {
  title: string
  section: DocsSection
  pages: DocsPageMeta[]
}

type Entry = string | { title: string; isNew: true }

function group(title: string, section: DocsSection, entries: Entry[]): DocsGroup {
  return {
    title,
    section,
    pages: entries.map((entry) => {
      const name = typeof entry === 'string' ? entry : entry.title
      const slug = slugify(name)
      return {
        title: name,
        slug,
        path: docsPath(section, slug),
        section,
        group: title,
        isNew: typeof entry === 'string' ? undefined : entry.isNew,
      }
    }),
  }
}

export const docsGroups: DocsGroup[] = [
  group('Getting Started', 'getting-started', ['Introduction', 'Using the System', 'Naming Conventions', 'Changelog']),
  group('Foundations', 'foundations', [
    'Colors',
    'Typography',
    'Icons',
    'Logo',
    { title: 'Brand', isNew: true },
    'Spacing',
    'Radius',
    'Effects',
    'Layout & Grid',
    'Theme',
    'Assets',
  ]),
  group('Actions & Forms', 'components', [
    'Button',
    'Input',
    'Password',
    'Phone Number',
    'OTP Field',
    'Text Area',
    'Select',
    'Dropdown',
    'Search',
    'Checkbox',
    'Radio Button',
    'Switch',
    'Slider',
    'Date Picker',
    'Calendar',
    'File Upload',
    { title: 'Form', isNew: true },
  ]),
  group('Navigation', 'components', ['Breadcrumb', 'Tabs', 'Pagination', 'Stepper']),
  group('Feedback & Status', 'components', [
    'Alert',
    'Banner',
    'Toast',
    'Tooltip',
    'Badge',
    'Progress Bar',
    'Spinner',
    'Skeleton',
    'Empty State',
  ]),
  group('Overlays', 'components', ['Dialog', 'Drawer', 'Hover Card']),
  group('Data Display', 'components', ['Accordion', 'Avatar', 'Table', { title: 'Charts', isNew: true }, 'Divider', 'Code Area']),
  group('Matr Studio Patterns', 'patterns', ['App Shell', 'Onboarding & Auth', 'Learning Paths']),
  group('Templates', 'templates', [
    'Sign In',
    'Sign Up',
    'Verification',
    'Password Reset',
    'Reset Email Sent',
    'New Password',
    'Onboarding',
    'Sidebar',
  ]),
]

/** Every page in sidebar order (drives previous / next). */
export const docsPages: DocsPageMeta[] = docsGroups.flatMap((g) => g.pages)

export const findPage = (path: string) => docsPages.find((p) => p.path === path)

export const neighbours = (page: DocsPageMeta) => {
  const i = docsPages.indexOf(page)
  return { prev: docsPages[i - 1], next: docsPages[i + 1] }
}

export interface DocsSectionTab {
  section: DocsSection
  label: string
  /** First page of the section, where the tab links to. */
  path: string
}

/** The five tabs in the docs header. */
export const docsSections: DocsSectionTab[] = [
  { section: 'getting-started', label: 'Getting Started', path: DOCS.introduction },
  { section: 'foundations', label: 'Foundations', path: DOCS.foundations },
  { section: 'components', label: 'Components', path: DOCS.components },
  { section: 'patterns', label: 'Patterns', path: DOCS.patterns },
  { section: 'templates', label: 'Templates', path: DOCS.templates },
]

export const sectionLabel = (section: DocsSection) => docsSections.find((s) => s.section === section)?.label ?? ''
