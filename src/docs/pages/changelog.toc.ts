import type { TocItem } from '../components/OnThisPage'
import { releases } from './changelog.data'

/** Headings listed in "On this page" for the Changelog: one entry per version (ids match the h2s in ClRelease). */
export const changelogToc: TocItem[] = releases.map((r) => ({ id: r.id, label: r.name }))
