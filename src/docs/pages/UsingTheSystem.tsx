import type { ReactNode } from 'react'
import { Link } from '../../components/Link'
import { PageFooter } from '../components/PageFooter'
import { UtsPathCard } from '../components/UtsPathCard'
import { UtsSubmitForm } from '../components/UtsSubmitForm'
import { findPage, neighbours } from '../nav'
import { DOCS } from '../paths'
import './DocsPage.css'
import './UsingTheSystem.css'

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="docs-inlinelink">
    {children}
  </Link>
)

interface StepProps {
  n: number
  title: string
  children: ReactNode
  visual?: ReactNode
}

/** One numbered step: number pill, title, body, and an optional illustration panel underneath. */
function Step({ n, title, children, visual }: StepProps) {
  return (
    <li className="uts-step">
      <div className="uts-step__head">
        <span className="uts-step__num" aria-hidden="true">
          {n}
        </span>
        <div className="uts-step__text">
          <h3 className="uts-step__title">
            <span className="uts-sr">Step {n}: </span>
            {title}
          </h3>
          <p className="uts-step__body">{children}</p>
        </div>
      </div>
      {visual}
    </li>
  )
}

/** Docs page: Getting Started / Using the System (Figma frame 49:3190). */
export default function UsingTheSystem() {
  const page = findPage(DOCS.usingTheSystem)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Getting Started</p>
        <h1 className="docs-h1">Using the System</h1>
        <p className="docs-lede">How to design Matr Studio screens and flows with this library.</p>
      </header>

      <section className="docs-section" aria-labelledby="getting-started">
        <h2 id="getting-started" className="docs-h2">Getting started</h2>
        <p className="docs-p">
          This file is published as the Matr Studio team library. Turn it on in any Matr Studio file to get the same colours, type,
          components and patterns used across the learner app, the admin portal, emails and matrstudio.com.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="designing-a-flow">
        <h2 id="designing-a-flow" className="docs-h2">Designing a flow</h2>
        <ol className="uts-steps">
          <Step n={1} title="Turn on the library">
            In your Matr Studio file, open Assets → Libraries and enable Matr Studio Design System. Keep it updated when the{' '}
            <A to={DOCS.changelog}>Changelog</A> has a new release.
          </Step>

          <Step
            n={2}
            title="Start from a pattern"
            visual={
              <div className="uts-visual" role="img" aria-label="A Submit a resource form next to a learning path card">
                <UtsSubmitForm />
                <UtsPathCard width={289} />
              </div>
            }
          >
            Learner screens start from the <A to={DOCS.appShell}>App Shell</A>, lesson pages from{' '}
            <A to={DOCS.learningPaths}>Learning Paths</A>, and anything a user fills in from the <A to={DOCS.form}>Form</A> templates.
            Build flows from existing components only; new ones are agreed first.
          </Step>

          <Step n={3} title="Show screens as flows">
            Lay screens out in the order a learner moves through them and connect them with arrows, rather than leaving loose frames.
          </Step>

          <Step
            n={4}
            title="Check light, dark and mobile web"
            visual={
              <div className="uts-visual" role="img" aria-label="The same path card in light mode and in dark mode">
                <figure className="uts-mode">
                  <div className="uts-mode__frame" data-theme="light">
                    <UtsPathCard width={272} theme="light" inProgress />
                  </div>
                  <figcaption className="uts-mode__caption">Light mode</figcaption>
                </figure>
                <figure className="uts-mode">
                  <div className="uts-mode__frame" data-theme="dark">
                    <UtsPathCard width={272} theme="dark" inProgress />
                  </div>
                  <figcaption className="uts-mode__caption">Dark mode</figcaption>
                </figure>
              </div>
            }
          >
            Set the theme mode on a frame and every component follows. On phones, open full screens instead of drawers or bottom
            sheets.
          </Step>

          <Step n={5} title="Hand off cleanly">
            Name layers by role, keep instances attached, check the <A to={DOCS.namingConventions}>Naming Conventions</A> page, and
            note anything new in the <A to={DOCS.changelog}>Changelog</A>.
          </Step>
        </ol>
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
