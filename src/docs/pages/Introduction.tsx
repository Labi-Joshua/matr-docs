import { Link } from '../../components/Link'
import arrowRight from '../../assets/docs/arrow-right.svg'
import catComponents from '../../assets/docs/cat-components.svg'
import catFoundations from '../../assets/docs/cat-foundations.svg'
import catPatterns from '../../assets/docs/cat-patterns.svg'
import catTemplates from '../../assets/docs/cat-templates.svg'
import figmaAlert from '../../assets/docs/figma-alert.svg'
import { MaskIcon } from '../components/Icon'
import { PageFooter } from '../components/PageFooter'
import { findPage, neighbours } from '../nav'
import { DOCS, FIGMA_FILE_URL } from '../paths'
import './DocsPage.css'

const principles = [
  { title: 'Calm by default', body: 'Soft greys, generous spacing and one orange accent keep attention on the lesson, not the interface.' },
  { title: 'Learner first', body: 'Every pattern earns its place by helping someone start, continue or finish a learning path.' },
  { title: 'One system, every surface', body: 'The learner app, admin portal, emails and matrstudio.com share the same tokens and components.' },
  { title: 'Light and dark everywhere', body: 'Every colour comes from a theme variable, so every screen and email ships in both modes.' },
  { title: 'Mobile web uses full screens', body: 'On phones we open full screens instead of drawers or bottom sheets, because they are easier to navigate.' },
  { title: 'Reuse before you create', body: 'Flows are built from existing components. New components and variables are agreed before they are added.' },
]

const categories = [
  {
    title: 'Foundations',
    icon: catFoundations,
    to: DOCS.foundations,
    body: 'Colours, typography, icons, logo, brand, spacing, radius, effects, layout grids and themes, all as variables and styles.',
  },
  {
    title: 'Components',
    icon: catComponents,
    to: DOCS.components,
    body: 'Buttons, inputs, selects, tabs, dialogs, charts and the rest of the core UI, each with variants and properties.',
  },
  {
    title: 'Matr Studio patterns',
    icon: catPatterns,
    to: DOCS.patterns,
    body: 'App Shell, Onboarding & Auth and Learning Paths: the parts that make Matr Studio feel like Matr Studio.',
  },
  {
    title: 'Templates and forms',
    icon: catTemplates,
    to: DOCS.templates,
    body: 'Sign in, sign up, password reset and onboarding screens, plus Submit a resource, Contact support, Report a problem and Join the waitlist.',
  },
  {
    title: 'Brand',
    icon: catFoundations,
    to: DOCS.brand,
    wide: true,
    body: 'App icon, transactional emails in light and dark, and share cards for achievements and new paths.',
  },
]

const links = [
  { title: 'Figma', sub: 'Matr Studio Design System', to: FIGMA_FILE_URL },
  { title: 'Website', sub: 'matrstudio.com', to: 'https://matrstudio.com' },
  { title: 'Changelog', sub: 'v0.5 · Nov 2026', to: DOCS.changelog },
]

/** Docs page: Getting Started / Introduction (Figma frame 12:2169). */
export default function Introduction() {
  const page = findPage(DOCS.introduction)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Getting Started</p>
        <h1 className="docs-h1">Introduction</h1>
        <p className="docs-lede">What the Matr Studio Design System is, who it is for and the principles behind it.</p>
      </header>

      <section className="docs-section" aria-labelledby="about">
        <h2 id="about" className="docs-h2">About</h2>
        <p className="docs-p">
          Matr Studio is a home for designers and developers to learn. It turns the best free videos, articles and tools into
          structured, beginner-friendly learning paths across UI/UX, product, brand, design systems, SEO, social media design and
          dev handoff, plus a searchable resource index anyone can contribute to.
        </p>
        <p className="docs-p">
          The Matr Studio Design System is the single source of truth for how Matr Studio looks and behaves. It holds the
          foundations, components and patterns behind the learner app, the admin portal, our emails and matrstudio.com, so every
          screen feels like the same product.
        </p>
        <p className="docs-p">
          Everything here is built with variables, auto layout and light and dark modes, so a screen designed in Figma behaves the
          way it will in code. Our goal is simple: keep the interface calm so learners can focus on learning.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="design-principles">
        <h2 id="design-principles" className="docs-h2">Design principles</h2>
        {principles.map((p) => (
          <div key={p.title} className="docs-principle">
            <h3 className="docs-h3">{p.title}</h3>
            <p className="docs-p">{p.body}</p>
          </div>
        ))}
      </section>

      <section className="docs-section" aria-labelledby="whats-inside">
        <h2 id="whats-inside" className="docs-h2">What’s inside</h2>
        <div className="docs-grid">
          {categories.map((c) => (
            <Link key={c.title} to={c.to} className={`docs-card${c.wide ? ' docs-card--wide' : ''}`}>
              <span className="docs-card__tile">
                <MaskIcon src={c.icon} size={20} />
              </span>
              <span className="docs-card__title">{c.title}</span>
              <span className="docs-card__body">{c.body}</span>
              <span className="docs-card__link">
                Browse
                <MaskIcon src={arrowRight} size={16} />
              </span>
            </Link>
          ))}
        </div>
        <div className="docs-callout" role="note">
          <span className="docs-callout__icon">
            <MaskIcon src={figmaAlert} size={20} />
          </span>
          <div className="docs-callout__text">
            <span className="docs-callout__title">Designing in Figma?</span>
            <span>
              Turn on the Matr Studio Design System library in Assets → Libraries. Every token and component on this site lives
              there.
            </span>
          </div>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="links">
        <h2 id="links" className="docs-h2">Links</h2>
        <div className="docs-links">
          {links.map((l) => (
            <Link key={l.title} to={l.to} className="docs-linkcard">
              <span className="docs-linkcard__title">{l.title}</span>
              <span className="docs-linkcard__sub">{l.sub}</span>
            </Link>
          ))}
        </div>
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
