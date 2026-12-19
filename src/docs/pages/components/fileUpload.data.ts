import type { DocProp } from '../../components/DocBlocks'

/** Content for the File Upload page (Figma frame 35:12059). Section ids double as the "On this page" targets. */
export interface FileUploadSection {
  id: string
  title: string
  description: string
  props: DocProp[]
}

export const fileUploadIntro = {
  eyebrow: 'Actions & Forms',
  title: 'File Upload',
  lead: 'Allows users to upload files via drag-and-drop or a file selection dialog for easy submission.',
  meta: ['4 components', '22 variants', 'Light & dark'],
}

/** Repo files (relative to src/) that make the live File Upload components run: .tsx first, then .css. */
export const fileUploadSourceFiles = [
  { name: 'FupParts.tsx', path: 'docs/components/FupParts.tsx' },
  { name: 'FupParts.css', path: 'docs/components/FupParts.css' },
]

export const fileUploadSections: FileUploadSection[] = [
  {
    id: 'file-upload-area',
    title: 'File Upload / Area',
    description: 'Drag-and-drop area with label, hint and uploaded file cards.',
    props: [
      { name: 'Label', values: 'True, False', defaultValue: 'true' },
      { name: 'Label Text', values: 'Text', defaultValue: 'Upload File' },
      { name: 'Description', values: 'True, False', defaultValue: 'true' },
      { name: 'Uploaded Cards', values: 'True, False', defaultValue: 'false' },
      { name: 'Uploaded Cards', values: 'Slot', defaultValue: '—' },
      { name: 'Required Indicator', values: 'True, False', defaultValue: 'false' },
      { name: 'Sub Label', values: 'True, False', defaultValue: 'false' },
      { name: 'Info icon Label', values: 'True, False', defaultValue: 'false' },
      { name: 'Info icon Hint', values: 'True, False', defaultValue: 'true' },
      { name: 'Hint', values: 'True, False', defaultValue: 'false' },
    ],
  },
  {
    id: 'file-upload-input',
    title: 'File Upload / Input',
    description: 'A compact field with a browse button or drop zone.',
    props: [{ name: 'Variant', values: 'Default, Drag & Drop, With Browse Button', defaultValue: 'Default' }],
  },
  {
    id: 'file-upload-card',
    title: 'File Upload / Card',
    description: 'A file being uploaded, uploaded or failed.',
    props: [
      { name: 'File Name', values: 'Text', defaultValue: 'File Attachment.pdf' },
      { name: 'Simplified', values: 'False, True', defaultValue: 'False' },
      { name: 'State', values: 'Error, Uploaded, Uploading', defaultValue: 'Uploading' },
    ],
  },
  {
    id: 'file-upload-avatar',
    title: 'File Upload / Avatar',
    description:
      'Avatar specific file upload, allowing users to upload files via drag-and-drop or a file selection dialog for easy submission.',
    props: [
      { name: 'Label', values: 'Text', defaultValue: 'Upload Image' },
      { name: 'Description', values: 'Text', defaultValue: 'Preferred size 1:1, up to 5MB' },
      { name: 'Variant', values: 'Company, User Avatar', defaultValue: 'User Avatar' },
      { name: 'Detailed', values: 'False, True', defaultValue: 'True' },
      { name: 'State', values: 'Empty, Uploaded', defaultValue: 'Empty' },
    ],
  },
]
