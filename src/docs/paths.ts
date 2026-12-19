// Single source of truth for docs URLs. Scheme: /docs/<section>/<page-slug>, where section is one of
// getting-started | foundations | components | patterns | templates (the five tabs in the docs header)
// and page-slug is the sidebar title in kebab-case (e.g. "Using the System" -> using-the-system).
// The landing page links to these, and the docs sidebar is built from the same scheme.

export const docsPath = (section: DocsSection, slug: string) => `/docs/${section}/${slug}`

export type DocsSection = 'getting-started' | 'foundations' | 'components' | 'patterns' | 'templates'

export const DOCS = {
  home: '/docs/getting-started/introduction',

  // Getting Started
  introduction: docsPath('getting-started', 'introduction'),
  usingTheSystem: docsPath('getting-started', 'using-the-system'),
  namingConventions: docsPath('getting-started', 'naming-conventions'),
  changelog: docsPath('getting-started', 'changelog'),

  // Foundations
  foundations: docsPath('foundations', 'colors'),
  colors: docsPath('foundations', 'colors'),
  typography: docsPath('foundations', 'typography'),
  icons: docsPath('foundations', 'icons'),
  logo: docsPath('foundations', 'logo'),
  brand: docsPath('foundations', 'brand'),
  spacing: docsPath('foundations', 'spacing'),
  radius: docsPath('foundations', 'radius'),
  effects: docsPath('foundations', 'effects'),
  layoutGrid: docsPath('foundations', 'layout-and-grid'),
  theme: docsPath('foundations', 'theme'),
  assets: docsPath('foundations', 'assets'),

  // Components
  components: docsPath('components', 'button'),
  button: docsPath('components', 'button'),
  form: docsPath('components', 'form'),
  charts: docsPath('components', 'charts'),
  emptyState: docsPath('components', 'empty-state'),
  badge: docsPath('components', 'badge'),
  avatar: docsPath('components', 'avatar'),
  alert: docsPath('components', 'alert'),
  switch: docsPath('components', 'switch'),
  input: docsPath('components', 'input'),
  password: docsPath('components', 'password'),
  phoneNumber: docsPath('components', 'phone-number'),
  otpField: docsPath('components', 'otp-field'),
  textArea: docsPath('components', 'text-area'),
  select: docsPath('components', 'select'),
  dropdown: docsPath('components', 'dropdown'),
  search: docsPath('components', 'search'),
  checkbox: docsPath('components', 'checkbox'),
  radioButton: docsPath('components', 'radio-button'),
  slider: docsPath('components', 'slider'),
  datePicker: docsPath('components', 'date-picker'),
  calendar: docsPath('components', 'calendar'),
  fileUpload: docsPath('components', 'file-upload'),
  breadcrumb: docsPath('components', 'breadcrumb'),
  tabs: docsPath('components', 'tabs'),
  pagination: docsPath('components', 'pagination'),
  stepper: docsPath('components', 'stepper'),
  banner: docsPath('components', 'banner'),
  toast: docsPath('components', 'toast'),
  tooltip: docsPath('components', 'tooltip'),
  progressBar: docsPath('components', 'progress-bar'),
  spinner: docsPath('components', 'spinner'),
  skeleton: docsPath('components', 'skeleton'),
  dialog: docsPath('components', 'dialog'),
  drawer: docsPath('components', 'drawer'),
  hoverCard: docsPath('components', 'hover-card'),
  accordion: docsPath('components', 'accordion'),
  table: docsPath('components', 'table'),
  divider: docsPath('components', 'divider'),
  codeArea: docsPath('components', 'code-area'),

  // Patterns
  patterns: docsPath('patterns', 'app-shell'),
  appShell: docsPath('patterns', 'app-shell'),
  onboardingAuth: docsPath('patterns', 'onboarding-and-auth'),
  learningPaths: docsPath('patterns', 'learning-paths'),

  // Templates
  templates: docsPath('templates', 'sign-in'),
  signIn: docsPath('templates', 'sign-in'),
  signUp: docsPath('templates', 'sign-up'),
  verification: docsPath('templates', 'verification'),
  passwordReset: docsPath('templates', 'password-reset'),
  resetEmailSent: docsPath('templates', 'reset-email-sent'),
  newPassword: docsPath('templates', 'new-password'),
  onboarding: docsPath('templates', 'onboarding'),
  sidebar: docsPath('templates', 'sidebar'),
} as const

/** Source file of the design system in Figma, used by "Figma file" / "Preview on Figma" links. */
export const FIGMA_FILE_URL = 'https://www.figma.com/design/B6pICxBy9XWXCJzpSPy36j/Matr-studio-documentation'
