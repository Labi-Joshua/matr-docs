import { NcRules } from '../components/NcRules'
import type { NcRule } from '../components/NcRules'
import { PageFooter } from '../components/PageFooter'
import { findPage, neighbours } from '../nav'
import { DOCS } from '../paths'
import './DocsPage.css'

interface RuleSection {
  id: string
  title: string
  lead: string
  rules: NcRule[]
}

// Copy is verbatim from Figma frame 49:4253 (Naming Conventions • Desktop).
const sections: RuleSection[] = [
  {
    id: 'principles',
    title: 'Principles',
    lead: 'Based on the UX Planet guide to naming conventions, adapted for Matr Studio.',
    rules: [
      { name: 'Clear and obvious', text: 'Spell names out so anyone can read them. "Button", not "btn". "Description", not "desc".' },
      { name: 'Consistent', text: 'Same object, same name, everywhere. Same pattern for every compound name.' },
      { name: 'Descriptive', text: 'Names say what a thing does or holds: "Form / Submit Resource", "Lesson Nav", "Path Card".' },
      { name: 'Unique', text: 'No two components share a name. Families use a slash, so "Tabs / Vertical" and "Tabs / Horizontal" never clash.' },
      { name: 'Versioned', text: 'Every change ships with a Changelog entry: "v1.2 · 23 Nov 2026". Status never goes in page names.' },
      { name: 'Documented', text: 'This page is the source of truth. Update it before introducing a new pattern.' },
    ],
  },
  {
    id: 'pages',
    title: 'Pages',
    lead: 'Pages are grouped by function, in the order a designer needs them.',
    rules: [
      {
        name: 'Section headers',
        text: '"❖ Name" followed by its pages, then a "---" divider. Sections: Foundations, Actions & Forms, Navigation, Feedback & Status, Overlays, Data Display, Matr Studio Patterns, Templates, Utilities, Parked.',
      },
      { name: 'Page names', text: 'Indented, one emoji per type, Title Case, singular: "➡️ Button", not "Buttons ✨ NEW".' },
      { name: 'Page emojis', text: '📄 Docs · ✴️ Foundation · ➡️ Component · 🟠 Matr Studio pattern · ❇️ Template · 🧪 Utility · ⏸️ Parked' },
      {
        name: 'Page layout',
        text: 'Documentation frame first (page header, one section per component group, footer), Examples frame to its right, light and dark side by side.',
      },
    ],
  },
  {
    id: 'components',
    title: 'Components',
    lead: 'How component and component set names are built.',
    rules: [
      {
        name: 'Pattern',
        text: '"Family / Name" in Title Case. The slash makes folders in the Assets panel: "Button / Primary", "Chart / Bar", "Form / Header", "Brand / Email".',
      },
      { name: 'Single components', text: 'Plain Title Case when there is no family: "Path Card", "Resume Card", "Top Bar".' },
      { name: 'Private parts', text: 'Start building blocks with an underscore so they are not published: "_Checkbox Base", "_Tab Menu Vertical".' },
      { name: 'Descriptions', text: 'Every component set gets a description: what it is, when to use it, and any rule (e.g. "Links, not codes").' },
    ],
  },
  {
    id: 'properties',
    title: 'Properties',
    lead: 'Component properties start with an emoji that signals their type, then Title Case.',
    rules: [
      { name: 'Variants', text: '🎛️ Variant · 📌 State · 📏 Size · 🎨 Color · 🖥️ Device · 📱 Platform · 🧭 Orientation / Align · 🏷️ Type' },
      { name: 'Text, swaps, toggles', text: '✏️ Title, ✏️ Label for text · 🔀 Icon for instance swaps · 🔘 Show Icon (or 🆎 Label) for booleans' },
      { name: 'Values', text: 'Title Case words ("Default", "In progress"). Sizes are plain numbers ("36"). Devices keep their emoji ("Desktop 💻", "Mobile 📱").' },
    ],
  },
  {
    id: 'layers-and-tokens',
    title: 'Layers and tokens',
    lead: 'Inside components and in variables.',
    rules: [
      { name: 'Layer names', text: 'Name layers by role: Title, Description, Icon, Divider, Content, Footer. No "Frame 2147228955" in components.' },
      {
        name: 'Colour tokens',
        text: 'Role paths in ◑ Theme Colors: background/bg-base, text/text-secondary, border/border soft, primary/key. Never hard-code a hex in a component.',
      },
      {
        name: 'Spacing and radius',
        text: '↔ Spacing uses pixel names ("16px"); ☀ Radius uses Tailwind-style names ("rounded - 2xl"). New variables only when agreed.',
      },
    ],
  },
]

/** Docs page: Getting Started / Naming Conventions (Figma frame 49:4253). */
export default function NamingConventions() {
  const page = findPage(DOCS.namingConventions)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Getting Started</p>
        <h1 className="docs-h1">Naming Conventions</h1>
        <p className="docs-lede">
          How pages, components, properties, layers and tokens are named in the Matr Studio Design System, so designers and
          developers can find and use things without guessing.
        </p>
      </header>

      {sections.map((s) => (
        <section key={s.id} className="docs-section" aria-labelledby={s.id}>
          <h2 id={s.id} className="docs-h2">{s.title}</h2>
          <p className="docs-p">{s.lead}</p>
          <NcRules rules={s.rules} label={`${s.title}: naming rules`} />
        </section>
      ))}

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
