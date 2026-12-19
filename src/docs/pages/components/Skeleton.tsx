import { useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { Skeleton, SkeletonBase } from '../../components/SklSkeleton'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Skeleton.css'

const skeletonCode = [
  'import { Skeleton } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>',
  '      <Skeleton variant="list---avatar-single-line" />',
  '      <Skeleton variant="list---user-profile-messages" />',
  '      <Skeleton variant="list---avatar-double-line" />',
  '      <Skeleton variant="list---cards" />',
  '    </div>',
  '  );',
  '}',
].join('\n')

const baseCode = [
  'import { SkeletonBase } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <div style={{ display: "flex", gap: 24 }}>',
  '      <SkeletonBase animationState="pulse-1" style={{ width: 250, height: 100 }} />',
  '      <SkeletonBase animationState="pulse-2" style={{ width: 250, height: 100 }} />',
  '    </div>',
  '  );',
  '}',
].join('\n')

const loadingCode = [
  'import { useState } from "react";',
  'import { Skeleton } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [loading, setLoading] = useState(true);',
  '',
  '  return (',
  '    <div>',
  '      <button type="button" onClick={() => setLoading((v) => !v)}>',
  '        {loading ? "Show content" : "Show skeleton"}',
  '      </button>',
  '      {loading ? (',
  '        <Skeleton variant="list---avatar-double-line" label="Loading your paths" />',
  '      ) : (',
  '        <ul aria-live="polite">',
  '          <li>UI/UX Design Foundations</li>',
  '          <li>Brand Identity Basics</li>',
  '          <li>Design Systems 101</li>',
  '        </ul>',
  '      )}',
  '    </div>',
  '  );',
  '}',
].join('\n')

/** Components / Feedback & Status / Skeleton (Figma "Skeleton • Desktop" 37:12152). Section ids are listed in skeleton.toc.ts. */
export default function SkeletonDocsPage() {
  const page = findPage(DOCS.skeleton)!
  const { prev, next } = neighbours(page)
  const [loading, setLoading] = useState(true)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Skeleton"
        lede="Placeholder UI elements that indicate loading content before it's fully rendered or available."
        chips={['2 components', '15 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="skeleton">
        <h2 className="docs-h2" id="skeleton">Skeleton</h2>
        <p className="docs-p">List and card layouts for content that is still loading.</p>
        <DocExample code={skeletonCode} filename="Skeleton.tsx">
          <Skeleton variant="list---avatar-single-line" />
          <Skeleton variant="list---user-profile-messages" />
          <Skeleton variant="list---avatar-double-line" />
          <Skeleton variant="list---cards" />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Slot', values: 'Slot', defaultValue: '—' },
            {
              name: 'Variant',
              values: 'List - Avatar Single Line, List - User Profile Messages, List - Avatar Double Line, List…',
              defaultValue: 'List - Avatar Single…',
            },
          ]}
        />

        <h3 className="docs-h3 skl-demo__title">Loading to loaded</h3>
        <p className="docs-p">
          Swap the skeleton for real content as soon as it arrives. The skeleton announces itself as busy, so screen
          readers say that content is loading.
        </p>
        <DocExample code={loadingCode} filename="LoadingExample.tsx">
          <div className="skl-demo">
            <button type="button" className="skl-demo__toggle" onClick={() => setLoading((v) => !v)}>
              {loading ? 'Show content' : 'Show skeleton'}
            </button>
            {loading ? (
              <Skeleton variant="list---avatar-double-line" label="Loading your paths" />
            ) : (
              <ul className="skl-demo__list" aria-live="polite">
                <li>UI/UX Design Foundations</li>
                <li>Brand Identity Basics</li>
                <li>Design Systems 101</li>
              </ul>
            )}
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="skeleton-base">
        <h2 className="docs-h2" id="skeleton-base">Skeleton Base</h2>
        <p className="docs-p">The pulsing block every skeleton is built from.</p>
        <DocExample code={baseCode} filename="SkeletonBase.tsx">
          <SkeletonBase animationState="pulse-1" style={{ width: 250, height: 100 }} />
          <SkeletonBase animationState="pulse-2" style={{ width: 250, height: 100 }} />
        </DocExample>
        <DocPropsTable
          props={[{ name: 'Animation State', values: 'Pulse 1, Pulse 2', defaultValue: 'Pulse 2' }]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Skeleton and Skeleton Base used on this page. Copy the files into your project.</p>
        <DocSource
          label="Skeleton source"
          files={[
            { name: 'SklSkeleton.tsx', path: 'docs/components/SklSkeleton.tsx' },
            { name: 'SklSkeleton.css', path: 'docs/components/SklSkeleton.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
