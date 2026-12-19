import type { ReactNode } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { LpaLessonOutlineExample } from '../../components/LpaLessonOutlineExample'
import lessonOutlineSource from '../../components/LpaLessonOutlineExample.tsx?raw'
import { LpaLessonRowExample } from '../../components/LpaLessonRowExample'
import lessonRowSource from '../../components/LpaLessonRowExample.tsx?raw'
import { LpaPathCardExample } from '../../components/LpaPathCardExample'
import pathCardSource from '../../components/LpaPathCardExample.tsx?raw'
import { LpaPathCoverExample } from '../../components/LpaPathCoverExample'
import pathCoverSource from '../../components/LpaPathCoverExample.tsx?raw'
import { LpaPathCoverTopicsExample } from '../../components/LpaPathCoverTopicsExample'
import { LpaPathFactExample } from '../../components/LpaPathFactExample'
import pathFactSource from '../../components/LpaPathFactExample.tsx?raw'
import { LpaResumeCardExample } from '../../components/LpaResumeCardExample'
import resumeCardSource from '../../components/LpaResumeCardExample.tsx?raw'
import { LpaStarButtonExample } from '../../components/LpaStarButtonExample'
import starButtonSource from '../../components/LpaStarButtonExample.tsx?raw'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './LearningPaths.css'
import LearningPathsPartB from './LearningPathsPartB'

const pathCardProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'UI/UX Design Foundat…' },
  { name: 'Description', values: 'Text', defaultValue: 'Go from layout basic…' },
  { name: 'Lessons', values: 'Text', defaultValue: '12 lessons' },
  { name: 'Hours', values: 'Text', defaultValue: '8 hrs' },
  { name: 'Status', values: 'Default, In progress, Completed', defaultValue: 'Default' },
]
const coverProps: DocProp[] = [
  { name: 'Topic', values: 'UI/UX, Brand, Product, SEO, Social media, Design systems, Dev handoff', defaultValue: 'UI/UX' },
]
const resumeProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'Product Design Essen…' },
  { name: 'Next', values: 'Text', defaultValue: 'Next: Lesson 5 · Map…' },
  { name: 'Progress', values: 'Text', defaultValue: '4 of 10 lessons done…' },
  { name: 'Layout', values: 'Desktop, Mobile', defaultValue: 'Desktop' },
]
const starProps: DocProp[] = [{ name: 'Starred', values: 'False, True', defaultValue: 'False' }]
const factProps: DocProp[] = [
  { name: 'Label', values: 'Text', defaultValue: 'Lessons' },
  { name: 'Value', values: 'Text', defaultValue: '12 lessons' },
]
const rowProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'What makes a layout …' },
  { name: 'Meta', values: 'Text', defaultValue: 'Video · 14 min · You…' },
  { name: 'Number', values: 'Text', defaultValue: '1' },
  { name: 'Type icon', values: 'Instance swap', defaultValue: '—' },
  { name: 'Quick check', values: 'True, False', defaultValue: 'false' },
  { name: 'State', values: 'Default, Current, Done', defaultValue: 'Default' },
]
const outlineProps: DocProp[] = [
  { name: 'Path title', values: 'Text', defaultValue: 'Product Design Essen…' },
  { name: 'Progress', values: 'Text', defaultValue: '3 of 10 lessons done…' },
  { name: 'Collapse toggle', values: 'True, False', defaultValue: 'false' },
  { name: 'Next lesson', values: 'Text', defaultValue: 'Next: Mapping user f…' },
  { name: 'Position', values: 'Text', defaultValue: '4/10' },
  { name: 'State', values: 'Expanded, Collapsed', defaultValue: 'Expanded' },
]

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section className="docs-section" aria-labelledby={id}>
      <h2 id={id} className="docs-h2">{title}</h2>
      <p className="docs-p">{intro}</p>
      {children}
    </section>
  )
}

function Source({ label, names }: { label: string; names: string[] }) {
  const files = names.flatMap((n) => [
    { name: `${n}.tsx`, path: `docs/components/${n}.tsx` },
    { name: `${n}.css`, path: `docs/components/${n}.css` },
  ])
  return (
    <>
      <h3 className="docs-h3 lpa-source-title">Source</h3>
      <DocSource label={label} files={files} />
    </>
  )
}

/** Docs page: Patterns / Learning Paths. Part A (this file) covers the first half; Part B lives in LearningPathsPartB.tsx. */
export default function LearningPathsPage() {
  const page = findPage(DOCS.learningPaths)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Matr Studio Patterns"
        title="Learning Paths"
        lede="Everything a learner touches inside a path: discovery cards, lesson pages, resources and the completion moment. Paths are built from free, open-source resources, so completion means going through every lesson."
        chips={['16 components', '45 variants', 'Light & dark']}
      />

      <Section id="path-card" title="Path Card" intro="Path in the catalogue, search results and Your paths. In progress shows the learner’s progress.">
        <DocExample code={pathCardSource} filename="LpaPathCardExample.tsx">
          <div className="lpa-preview"><LpaPathCardExample /></div>
        </DocExample>
        <DocPropsTable props={pathCardProps} />
        <Source label="Path Card source" names={['LpaPathCard', 'LpaPathCover']} />
      </Section>

      <Section id="path-cover" title="Path Cover" intro="Generated cover art for a learning path, one per topic, using utility colours so covers adapt to dark mode.">
        <DocExample code={pathCoverSource} filename="LpaPathCoverExample.tsx" stack>
          <LpaPathCoverExample />
        </DocExample>
        <p className="lpa-sub-label">All topics</p>
        <div className="lpa-preview-topics"><LpaPathCoverTopicsExample /></div>
        <DocPropsTable props={coverProps} />
        <Source label="Path Cover source" names={['LpaPathCover']} />
      </Section>

      <Section id="resume-card" title="Resume Card" intro="“Continue learning” card on Home: next lesson, progress, last active and a Continue button.">
        <DocExample code={resumeCardSource} filename="LpaResumeCardExample.tsx" stack>
          <LpaResumeCardExample />
        </DocExample>
        <DocPropsTable props={resumeProps} />
        <Source label="Resume Card source" names={['LpaResumeCard']} />
      </Section>

      <Section id="star-button" title="Star Button" intro="Star a path to save it to Your paths.">
        <DocExample code={starButtonSource} filename="LpaStarButtonExample.tsx">
          <LpaStarButtonExample />
        </DocExample>
        <DocPropsTable props={starProps} />
        <Source label="Star Button source" names={['LpaStarButton']} />
      </Section>

      <Section id="path-fact" title="Path Fact" intro="Key fact about a path (lessons, time, level, cost) in the path detail header.">
        <DocExample code={pathFactSource} filename="LpaPathFactExample.tsx">
          <LpaPathFactExample />
        </DocExample>
        <DocPropsTable props={factProps} />
        <Source label="Path Fact source" names={['LpaPathFact']} />
      </Section>

      <Section id="lesson-row" title="Lesson Row" intro="One lesson in a path. Current is the next lesson to take; Done is marked done by the learner.">
        <DocExample code={lessonRowSource} filename="LpaLessonRowExample.tsx" stack>
          <LpaLessonRowExample />
        </DocExample>
        <DocPropsTable props={rowProps} />
        <Source label="Lesson Row source" names={['LpaLessonRow']} />
      </Section>

      <Section id="lesson-outline" title="Lesson Outline" intro="Path outline beside a lesson: expanded list on desktop, collapsed bar on mobile.">
        <DocExample code={lessonOutlineSource} filename="LpaLessonOutlineExample.tsx">
          <div className="lpa-preview"><LpaLessonOutlineExample /></div>
        </DocExample>
        <DocPropsTable props={outlineProps} />
        <Source label="Lesson Outline source" names={['LpaLessonOutline', 'LpaLessonRow']} />
      </Section>

      <LearningPathsPartB />
      {page && <PageFooter {...neighbours(page)} />}
    </article>
  )
}
