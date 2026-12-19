import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { ObaHelpChip } from '../../components/ObaHelpChip'
import { ObaMiniPathCard } from '../../components/ObaMiniPathCard'
import { ObaSignInArt } from '../../components/ObaSignInArt'
import { ObaStepItem } from '../../components/ObaStepItem'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './OnboardingAuth.css'

// Complete, runnable usage samples (the real components are shown in full under each "Source" heading).
const stepItemCode = `import { OnboardingStepItem } from "@matrstudio/ui";

export function Example() {
  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 416 }}>
      <OnboardingStepItem description="What you want from Matr Studio">
        Your goal
      </OnboardingStepItem>
      <OnboardingStepItem state="active" description="What you want from Matr Studio">
        Your goal
      </OnboardingStepItem>
      <OnboardingStepItem state="done" description="What you want from Matr Studio">
        Your goal
      </OnboardingStepItem>
    </div>
  );
}`

const miniCardCode = `import { MiniPathCard } from "@matrstudio/ui";

export function Example() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
      <MiniPathCard meta="Beginner · 9 lessons" variant="compact" faded={false}>
        Brand Identity Basics
      </MiniPathCard>
      <MiniPathCard meta="Beginner · 9 lessons" variant="featured" progress={25} badge="For you">
        Brand Identity Basics
      </MiniPathCard>
    </div>
  );
}`

const helpChipCode = `import { HelpChip } from "@matrstudio/ui";

export function Example() {
  return (
    <HelpChip href="https://matrstudio.com/help">
      Help centre
    </HelpChip>
  );
}`

const signInArtCode = `import { SignInArt } from "@matrstudio/ui";

export function Example() {
  return (
    <aside aria-hidden="true">
      <SignInArt />
    </aside>
  );
}`

/** Patterns / Onboarding & Auth (Figma "Onboarding & Auth • Desktop" 41:4054). Section ids are listed in onboardingAuth.toc.ts. */
export default function OnboardingAuthPage() {
  const page = findPage(DOCS.onboardingAuth)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Matr Studio Patterns"
        title="Onboarding & Auth"
        lede="Pieces used in the first-run onboarding modal and the split-screen sign-in and sign-up layouts. Waitlist users land here when they are invited to create an account."
        chips={['4 components', '8 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="onboarding-step-item">
        <h2 className="docs-h2" id="onboarding-step-item">Onboarding Step Item</h2>
        <p className="docs-p">
          Left-pane list row in the onboarding modal (welcome features and setup steps). Active adds a fill and a primary marker.
        </p>
        <DocExample code={stepItemCode} filename="Example.tsx" stack>
          <ObaStepItem description="What you want from Matr Studio">Your goal</ObaStepItem>
          <ObaStepItem state="active" description="What you want from Matr Studio">Your goal</ObaStepItem>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Title', values: 'Text', defaultValue: 'Your goal' },
            { name: 'Description', values: 'Text', defaultValue: 'What you want from M…' },
            { name: 'State', values: 'Default, Active, Done', defaultValue: 'Default' },
          ]}
        />
        <div className="oba-source">
          <h3 className="docs-h3">Source</h3>
          <DocSource
            label="Onboarding Step Item source"
            files={[
              { name: 'ObaStepItem.tsx', path: 'docs/components/ObaStepItem.tsx' },
              { name: 'ObaStepItem.css', path: 'docs/components/ObaStepItem.css' },
            ]}
          />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="mini-path-card">
        <h2 className="docs-h2" id="mini-path-card">Mini Path Card</h2>
        <p className="docs-p">Path preview card used in onboarding illustrations. Featured adds a progress bar and badge; Faded dims it.</p>
        <DocExample code={miniCardCode} filename="Example.tsx">
          <ObaMiniPathCard meta="Beginner · 9 lessons">Brand Identity Basics</ObaMiniPathCard>
          <ObaMiniPathCard meta="Beginner · 9 lessons" variant="featured">Brand Identity Basics</ObaMiniPathCard>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Title', values: 'Text', defaultValue: 'Brand Identity Basics' },
            { name: 'Meta', values: 'Text', defaultValue: 'Beginner · 9 lessons' },
            { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
            { name: 'Variant', values: 'Compact, Featured', defaultValue: 'Compact' },
            { name: 'Faded', values: 'False, True', defaultValue: 'False' },
          ]}
        />
        <div className="oba-source">
          <h3 className="docs-h3">Source</h3>
          <DocSource
            label="Mini Path Card source"
            files={[
              { name: 'ObaMiniPathCard.tsx', path: 'docs/components/ObaMiniPathCard.tsx' },
              { name: 'ObaMiniPathCard.css', path: 'docs/components/ObaMiniPathCard.css' },
            ]}
          />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="help-chip">
        <h2 className="docs-h2" id="help-chip">Help Chip</h2>
        <p className="docs-p">Small help link chip in the onboarding modal footer.</p>
        <DocExample code={helpChipCode} filename="Example.tsx">
          <ObaHelpChip href="https://matrstudio.com">Help centre</ObaHelpChip>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Label', values: 'Text', defaultValue: 'Help centre' },
            { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
          ]}
        />
        <div className="oba-source">
          <h3 className="docs-h3">Source</h3>
          <DocSource
            label="Help Chip source"
            files={[
              { name: 'ObaHelpChip.tsx', path: 'docs/components/ObaHelpChip.tsx' },
              { name: 'ObaHelpChip.css', path: 'docs/components/ObaHelpChip.css' },
            ]}
          />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="sign-in-art">
        <h2 className="docs-h2" id="sign-in-art">Sign-in Art</h2>
        <p className="docs-p">Brand ribbon artwork for the right-hand panel of sign-in and sign-up. Pair it with the full matrstudio wordmark.</p>
        <DocExample code={signInArtCode} filename="Example.tsx">
          <ObaSignInArt />
        </DocExample>
        <div className="oba-source">
          <h3 className="docs-h3">Source</h3>
          <DocSource
            label="Sign-in Art source"
            files={[
              { name: 'ObaSignInArt.tsx', path: 'docs/components/ObaSignInArt.tsx' },
              { name: 'ObaSignInArt.css', path: 'docs/components/ObaSignInArt.css' },
            ]}
          />
        </div>
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
