import type { FrmIconName } from './FrmParts'

// Content of the four ready-made forms (Figma frames inside 35:13973).
type FieldType = 'text' | 'email' | 'url' | 'select' | 'textarea' | 'checkbox' | 'upload'

export interface FieldDef {
  name: string
  label: string
  type: FieldType
  placeholder?: string
  options?: string[]
  required?: boolean
}

export interface FormDef {
  key: string
  icon: FrmIconName
  title: string
  description: string
  submitLabel: string
  successTitle: string
  successMessage: string
  fields: FieldDef[]
}

const TOPICS = ['UI/UX design', 'Product design', 'Brand', 'Design systems', 'SEO', 'Social media design', 'Dev handoff']

export const formDefs: Record<string, FormDef> = {
  submitResource: {
    key: 'submit-resource',
    icon: 'upload',
    title: 'Submit a resource',
    description: 'Share a free video, article or tool. Our curators review every submission before it goes live.',
    submitLabel: 'Submit for review',
    successTitle: 'Thanks, we got it',
    successMessage: 'We will email you once the team has had a look. This usually takes two working days.',
    fields: [
      { name: 'link', label: 'Resource link', type: 'url', placeholder: 'https://', required: true },
      { name: 'title', label: 'Title', type: 'text', placeholder: 'e.g. Intro to UX research', required: true },
      { name: 'type', label: 'Type', type: 'select', placeholder: 'Video, article or tool', options: ['Video', 'Article', 'Tool'], required: true },
      { name: 'topic', label: 'Topic', type: 'select', placeholder: 'Choose a topic', options: TOPICS, required: true },
      { name: 'why', label: 'Why is it useful?', type: 'textarea', placeholder: 'Tell learners what they will get from it', required: true },
      { name: 'mine', label: 'I made this resource', type: 'checkbox' },
    ],
  },
  contactSupport: {
    key: 'contact-support',
    icon: 'frown',
    title: 'Contact support',
    description: 'Tell us what you need and we will reply by email within two working days.',
    submitLabel: 'Send message',
    successTitle: 'Thanks, we got it',
    successMessage: 'We will reply by email within two working days.',
    fields: [
      { name: 'name', label: 'Name', type: 'text', placeholder: 'Ada Lovelace', required: true },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'ada@example.com', required: true },
      { name: 'topic', label: 'Topic', type: 'select', placeholder: 'Account, paths, submissions…', options: ['Account', 'Learning paths', 'Submissions', 'Something else'] },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'How can we help?', required: true },
      { name: 'files', label: 'Attachments (optional)', type: 'upload' },
    ],
  },
  reportProblem: {
    key: 'report-problem',
    icon: 'alert',
    title: 'Report a problem',
    description: 'Something broken or not loading? Tell us where it happened.',
    submitLabel: 'Send report',
    successTitle: 'Thanks, we got it',
    successMessage: 'The team will look into it and update you by email if we need more detail.',
    fields: [
      { name: 'where', label: 'Where did it happen?', type: 'select', placeholder: 'Choose a page', options: ['Home', 'Learning paths', 'Lesson page', 'Library', 'Saved', 'Settings'], required: true },
      { name: 'link', label: 'Page link (optional)', type: 'url', placeholder: 'https://matrstudio.com/…' },
      { name: 'wrong', label: 'What went wrong?', type: 'textarea', placeholder: 'Steps to reproduce help us fix it faster', required: true },
      { name: 'shot', label: 'Screenshot (optional)', type: 'upload' },
    ],
  },
  joinWaitlist: {
    key: 'join-waitlist',
    icon: 'star',
    title: 'Join the waitlist',
    description: 'Be first in when Matr Studio opens. We will email you an invite.',
    submitLabel: 'Join the waitlist',
    successTitle: 'You are on the list',
    successMessage: 'We will email you an invite as soon as Matr Studio opens.',
    fields: [
      { name: 'name', label: 'Full name', type: 'text', placeholder: 'Ada Lovelace', required: true },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'ada@example.com', required: true },
      { name: 'role', label: 'I am mostly a…', type: 'select', placeholder: 'Designer, developer or both', options: ['Designer', 'Developer', 'Both'] },
      { name: 'paths', label: 'Email me when new paths launch', type: 'checkbox' },
    ],
  },
}

