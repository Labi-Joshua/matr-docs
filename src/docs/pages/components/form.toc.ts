import type { TocItem } from '../../components/OnThisPage'
import { formSections } from './form.data'

/** Headings listed in "On this page" for Form: one per section (ids match the h2s in Form.tsx). */
export const formToc: TocItem[] = formSections.map((s) => ({ id: s.id, label: s.title })).concat([{ id: 'source', label: 'Source' }])
