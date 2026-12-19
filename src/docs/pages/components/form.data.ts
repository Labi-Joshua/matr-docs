import type { DocProp } from '../../components/DocBlocks'

/** Content for the Form page (Figma frame 35:13973). Section ids double as the "On this page" targets. */
export interface FormSection {
  id: string
  title: string
  description: string
  props: DocProp[]
}

export const formIntro = {
  eyebrow: 'Actions & Forms',
  title: 'Form',
  lead: 'Form building blocks and ready-made Matr Studio forms. Every form uses the house modal style: dashed icon badge, title with a muted description, dashed divider, fields grouped in a soft grey panel and a dark primary button.',
  meta: ['7 components', '14 variants', 'Light & dark'],
}

/**
 * Repo files (relative to src/) that make the live forms run: the .tsx first, then the .css, then the data helper.
 * FrmForms uses FupParts (the attachment dropzone), so those two files are included.
 */
export const formSourceFiles = [
  { name: 'FrmForms.tsx', path: 'docs/components/FrmForms.tsx' },
  { name: 'FrmParts.tsx', path: 'docs/components/FrmParts.tsx' },
  { name: 'FupParts.tsx', path: 'docs/components/FupParts.tsx' },
  { name: 'FrmForms.css', path: 'docs/components/FrmForms.css' },
  { name: 'FrmParts.css', path: 'docs/components/FrmParts.css' },
  { name: 'FupParts.css', path: 'docs/components/FupParts.css' },
  { name: 'frmForms.data.ts', path: 'docs/components/frmForms.data.ts' },
]

const device: DocProp[] = [{ name: 'Device', values: 'Desktop 💻, Mobile 📱', defaultValue: 'Desktop 💻' }]

export const formSections: FormSection[] = [
  {
    id: 'form-header',
    title: 'Form / Header',
    description:
      'Top of every Matr Studio form and modal: icon in a dashed circular badge, title, muted description and a dashed divider. Swap the icon to match the task.',
    props: [
      { name: 'Title', values: 'Text', defaultValue: 'Form title' },
      { name: 'Description', values: 'Text', defaultValue: 'A short line that explains what this form is for.' },
      { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
      { name: 'Show Icon', values: 'True, False', defaultValue: 'true' },
      { name: 'Show Divider', values: 'True, False', defaultValue: 'true' },
      { name: 'Align', values: 'Left, Center', defaultValue: 'Left' },
    ],
  },
  {
    id: 'form-footer',
    title: 'Form / Footer',
    description:
      'Form actions. Primary is the dark Strong button, secondary is Outline. Right for desktop modals, Split when you need a helper line, Stacked for mobile web full screens.',
    props: [
      { name: 'Secondary Button', values: 'True, False', defaultValue: 'true' },
      { name: 'Helper Text', values: 'Text', defaultValue: 'Fields marked * are required' },
      { name: 'Layout', values: 'Right, Split, Stacked', defaultValue: 'Right' },
    ],
  },
  {
    id: 'form-success',
    title: 'Form / Success',
    description:
      'Confirmation shown in place of a form after it is sent (resource submitted, support message sent, report received).',
    props: [
      { name: 'Title', values: 'Text', defaultValue: 'Thanks, we got it' },
      { name: 'Message', values: 'Text', defaultValue: 'We will email you once the team has had a look. This usually takes two working days.' },
    ],
  },
  {
    id: 'form-submit-resource',
    title: 'Form / Submit Resource',
    description:
      'Lets any learner suggest a free video, article or tool for the resource index. Submissions go to curator review before they appear.',
    props: device,
  },
  {
    id: 'form-contact-support',
    title: 'Form / Contact Support',
    description: 'Help centre contact form. Replies go to the learner by email.',
    props: device,
  },
  {
    id: 'form-report-a-problem',
    title: 'Form / Report a Problem',
    description: 'Help centre bug report for broken lessons, dead links and loading issues.',
    props: device,
  },
  {
    id: 'form-join-waitlist',
    title: 'Form / Join Waitlist',
    description:
      'Waitlist sign-up on matrstudio.com. Invited people later get an email prompting them to create an account.',
    props: device,
  },
]
