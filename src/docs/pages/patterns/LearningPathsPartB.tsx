import type { ReactNode } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp, DocSourceFile } from '../../components/DocBlocks'
import { LpbArticlePreviewExample } from '../../components/LpbArticlePreviewExample'
import articlePreviewSource from '../../components/LpbArticlePreviewExample.tsx?raw'
import { LpbCelebrationArtExample } from '../../components/LpbCelebrationArtExample'
import celebrationArtSource from '../../components/LpbCelebrationArtExample.tsx?raw'
import { LpbCompletionModalExample } from '../../components/LpbCompletionModalExample'
import completionModalSource from '../../components/LpbCompletionModalExample.tsx?raw'
import { LpbLessonNavExample } from '../../components/LpbLessonNavExample'
import lessonNavSource from '../../components/LpbLessonNavExample.tsx?raw'
import { LpbRatingExample } from '../../components/LpbRatingExample'
import ratingSource from '../../components/LpbRatingExample.tsx?raw'
import { LpbResourceCardExample } from '../../components/LpbResourceCardExample'
import resourceCardSource from '../../components/LpbResourceCardExample.tsx?raw'
import { LpbResourceRowExample } from '../../components/LpbResourceRowExample'
import resourceRowSource from '../../components/LpbResourceRowExample.tsx?raw'
import { LpbUpNextCardExample } from '../../components/LpbUpNextCardExample'
import upNextSource from '../../components/LpbUpNextCardExample.tsx?raw'
import { LpbVideoEmbedExample } from '../../components/LpbVideoEmbedExample'
import videoEmbedSource from '../../components/LpbVideoEmbedExample.tsx?raw'
import './LearningPathsPartB.css'

/** Repo files behind a live preview, for the Source tabs. A name ending in "+css" also lists its stylesheet. */
const files = (...names: string[]): DocSourceFile[] =>
  names.flatMap((n) => {
    const withCss = n.endsWith('+css')
    const base = withCss ? n.slice(0, -4) : n
    const out: DocSourceFile[] = [{ name: `${base}.tsx`, path: `docs/components/${base}.tsx` }]
    if (withCss) out.push({ name: `${base}.css`, path: `docs/components/${base}.css` })
    return out
  })

function Section({
  id,
  title,
  lead,
  children,
  props,
  sources,
  label,
}: {
  id: string
  title: string
  lead: string
  children: ReactNode
  props?: DocProp[]
  sources: DocSourceFile[]
  label: string
}) {
  return (
    <section className="docs-section" aria-labelledby={id}>
      <h2 className="docs-h2" id={id}>{title}</h2>
      <p className="docs-p">{lead}</p>
      {children}
      {props && <DocPropsTable props={props} />}
      <h3 className="docs-h3 lpbpage__source">Source</h3>
      <DocSource label={label} files={sources} />
    </section>
  )
}

/** Patterns / Learning Paths, part B (Figma "Learning Paths • Desktop" 41:5719): Video Embed through Celebration Art.
 *  Part A (intro, Path Card ... Lesson Outline) and the closing links live in LearningPaths.tsx. Section ids: learningPaths.partB.toc.ts. */
export default function LearningPathsPartB() {
  return (
    <>
      <Section
        id="video-embed"
        title="Video Embed"
        lead="Embedded video for a lesson. Unavailable is shown when the resource fails to load."
        label="Video Embed source"
        sources={files('LpbVideoEmbed+css', 'LpbIcon')}
        props={[
          { name: 'Duration', values: 'Text', defaultValue: '14:32' },
          { name: 'Source', values: 'Text', defaultValue: 'YouTube' },
          { name: 'Source logo', values: 'Instance swap', defaultValue: '—' },
          { name: 'State', values: 'Poster, Unavailable', defaultValue: 'Poster' },
        ]}
      >
        <DocExample code={videoEmbedSource} filename="LpbVideoEmbedExample.tsx">
          <LpbVideoEmbedExample />
        </DocExample>
      </Section>

      <Section
        id="article-preview"
        title="Article Preview"
        lead="Article lesson. Opens the source in a reading window beside the app."
        label="Article Preview source"
        sources={files('LpbArticlePreview+css', 'LpbButton+css', 'LpbIcon')}
        props={[
          { name: 'Source', values: 'Text', defaultValue: 'Nielsen Norman Group' },
          { name: 'Meta', values: 'Text', defaultValue: 'Article · 8 min read' },
          { name: 'Title', values: 'Text', defaultValue: 'Turning research into insights' },
          { name: 'Excerpt', values: 'Text', defaultValue: 'How to move from interview notes to clear, shareable insights your team can act on.' },
          { name: 'State', values: 'Default, Reading', defaultValue: 'Default' },
        ]}
      >
        <DocExample code={articlePreviewSource} filename="LpbArticlePreviewExample.tsx" stack>
          <LpbArticlePreviewExample />
        </DocExample>
      </Section>

      <Section
        id="lesson-nav"
        title="Lesson Nav"
        lead="Bottom bar on a lesson page: Previous, position, Mark as done and Next."
        label="Lesson Nav source"
        sources={files('LpbLessonNav+css', 'LpbButton+css', 'LpbIcon')}
        props={[
          { name: 'Position', values: 'Text', defaultValue: 'Lesson 4 of 10' },
          { name: 'State', values: 'Not done, Done', defaultValue: 'Not done' },
        ]}
      >
        <DocExample code={lessonNavSource} filename="LpbLessonNavExample.tsx" stack>
          <LpbLessonNavExample />
        </DocExample>
      </Section>

      <Section
        id="up-next-card"
        title="Up Next Card"
        lead="Shown after a lesson is marked done: the next lesson and a button to start it."
        label="Up Next Card source"
        sources={files('LpbUpNextCard+css', 'LpbButton+css', 'LpbIcon')}
      >
        <DocExample code={upNextSource} filename="LpbUpNextCardExample.tsx">
          <LpbUpNextCardExample />
        </DocExample>
      </Section>

      <Section
        id="resource-card"
        title="Resource Card"
        lead="A resource in the Library with thumbnail, source, length, type, Save and Open."
        label="Resource Card source"
        sources={files('LpbResourceCard+css', 'LpbTypeBadge+css', 'LpbIcon')}
        props={[
          { name: 'Title', values: 'Text', defaultValue: 'Mapping user flows' },
          { name: 'Meta', values: 'Text', defaultValue: 'UI/UX · Beginner' },
          { name: 'Source', values: 'Text', defaultValue: 'YouTube' },
          { name: 'Length', values: 'Text', defaultValue: '14:32' },
          { name: 'Source logo', values: 'Instance swap', defaultValue: '—' },
          { name: 'Type', values: 'Video, Article, Tool', defaultValue: 'Video' },
        ]}
      >
        <DocExample code={resourceCardSource} filename="LpbResourceCardExample.tsx" stack>
          <LpbResourceCardExample />
        </DocExample>
      </Section>

      <Section
        id="resource-row"
        title="Resource Row"
        lead="A single resource (video, article or tool) with a type badge and external link."
        label="Resource Row source"
        sources={files('LpbResourceRow+css', 'LpbTypeBadge+css', 'LpbIcon')}
        props={[
          { name: 'Title', values: 'Text', defaultValue: 'Design Systems in Figma: full course' },
          { name: 'Meta', values: 'Text', defaultValue: 'Video · 1 h 12 min · YouTube' },
          { name: 'Brand logo', values: 'Instance swap', defaultValue: '—' },
          { name: 'Leading', values: 'Icon, Brand logo', defaultValue: 'Icon' },
          { name: 'State', values: 'Default, Hover', defaultValue: 'Default' },
        ]}
      >
        <DocExample code={resourceRowSource} filename="LpbResourceRowExample.tsx" stack>
          <LpbResourceRowExample />
        </DocExample>
      </Section>

      <Section
        id="completion-modal"
        title="Completion Modal"
        lead="Shown when a learner finishes a path: celebrate with stats and rating, then share."
        label="Completion Modal source"
        sources={files('LpbCompletionModal+css', 'LpbModalDialog+css', 'LpbRating+css', 'LpbCelebrationArt', 'LpbButton+css', 'LpbIcon')}
        props={[
          { name: 'Path title', values: 'Text', defaultValue: 'Product Design Essentials' },
          { name: 'Heading', values: 'Text', defaultValue: 'You finished Product Design Essentials' },
          { name: 'Message', values: 'Text', defaultValue: 'Ten lessons done. That’s a real step forward, Ada.' },
          { name: 'View', values: 'Celebrate, Share, Celebrate full screen, Share full screen', defaultValue: 'Celebrate' },
        ]}
      >
        <DocExample code={completionModalSource} filename="LpbCompletionModalExample.tsx" stack>
          <LpbCompletionModalExample />
        </DocExample>
      </Section>

      <Section
        id="rating"
        title="Rating"
        lead="Five-star rating input. Value 0 is the empty state before someone rates a path."
        label="Rating source"
        sources={files('LpbRating+css', 'LpbIcon')}
        props={[{ name: 'Value', values: '0, 1, 2, 3, 4, 5', defaultValue: '0' }]}
      >
        <DocExample code={ratingSource} filename="LpbRatingExample.tsx">
          <LpbRatingExample />
        </DocExample>
      </Section>

      <Section
        id="celebration-art"
        title="Celebration Art"
        lead="Header illustration for the Completion Modal: a rocket lifting off through clouds."
        label="Celebration Art source"
        sources={files('LpbCelebrationArt')}
      >
        <DocExample code={celebrationArtSource} filename="LpbCelebrationArtExample.tsx">
          <LpbCelebrationArtExample />
        </DocExample>
      </Section>
    </>
  )
}
