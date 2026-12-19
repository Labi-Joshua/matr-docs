import type { TocItem } from '../../components/OnThisPage'
import { fileUploadSections } from './fileUpload.data'

/** Headings listed in "On this page" for File Upload: one per section (ids match the h2s in FileUpload.tsx). */
export const fileUploadToc: TocItem[] = fileUploadSections.map((s) => ({ id: s.id, label: s.title })).concat([{ id: 'source', label: 'Source' }])
