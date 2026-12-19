import type { TocItem } from '../../components/OnThisPage'
import { assetSections } from './assets.data'

/** Headings listed in "On this page" for Assets: one per gallery section, then Source (ids match the h2s in Assets.tsx). */
export const assetsToc: TocItem[] = [...assetSections.map((s) => ({ id: s.id, label: s.title })), { id: 'source', label: 'Source' }]
