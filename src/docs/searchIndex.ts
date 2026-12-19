import type { TocItem } from './components/OnThisPage'
import { docsPages, findPage, sectionLabel } from './nav'
import type { DocsPageMeta } from './nav'
import { introductionToc } from './pages/introduction.toc'
import { usingTheSystemToc } from './pages/usingTheSystem.toc'
import { namingConventionsToc } from './pages/namingConventions.toc'
import { changelogToc } from './pages/changelog.toc'
import type { DocsSection } from './paths'

/** One thing the ⌘K search can open: a docs page, or a heading inside a page. */
export interface SearchEntry {
  id: string
  title: string
  /** Second line in the result row, e.g. "Actions & Forms" (pages) or "Actions & Forms › Button" (headings). */
  subtitle: string
  section: DocsSection
  /** Group label in the dialog, e.g. "Components". */
  sectionLabel: string
  /** Destination path, with a #hash for headings. */
  path: string
  kind: 'page' | 'heading'
}

const pageEntry = (page: DocsPageMeta): SearchEntry => ({
  id: page.path,
  title: page.title,
  subtitle: page.group,
  section: page.section,
  sectionLabel: sectionLabel(page.section),
  path: page.path,
  kind: 'page',
})

const headingEntries = (pagePath: string, toc: TocItem[]): SearchEntry[] => {
  const page = findPage(pagePath)
  if (!page) return []
  return toc.map((item) => ({
    id: `${page.path}#${item.id}`,
    title: item.label,
    subtitle: `${page.group} › ${page.title}`,
    section: page.section,
    sectionLabel: sectionLabel(page.section),
    path: `${page.path}#${item.id}`,
    kind: 'heading' as const,
  }))
}

// Pages come straight from the sidebar tree, so every page is searchable as soon as it is added to nav.ts.
// Headings come from each page's "On this page" list: import its toc here, or call addSearchEntries() from the page.
const entries: SearchEntry[] = [
  ...docsPages.map(pageEntry),
  ...headingEntries(findPageByTitle('Introduction'), introductionToc),
  ...headingEntries(findPageByTitle('Using the System'), usingTheSystemToc),
  ...headingEntries(findPageByTitle('Naming Conventions'), namingConventionsToc),
  ...headingEntries(findPageByTitle('Changelog'), changelogToc),
]

function findPageByTitle(title: string) {
  return docsPages.find((p) => p.title === title)?.path ?? ''
}

/** Every searchable entry. */
export const getSearchEntries = () => entries

/** Register extra entries (for example headings of a page that is written later). Duplicate ids are ignored. */
export function addSearchEntries(extra: SearchEntry[]) {
  const seen = new Set(entries.map((e) => e.id))
  for (const e of extra) {
    if (!seen.has(e.id)) {
      seen.add(e.id)
      entries.push(e)
    }
  }
}

/** Convenience for pages: index a page's headings from its toc. */
export const addPageHeadings = (pagePath: string, toc: TocItem[]) => addSearchEntries(headingEntries(pagePath, toc))
