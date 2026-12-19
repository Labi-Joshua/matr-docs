import { useState } from 'react'
import { BanBanner, BanLink, BanPresets, BanStage } from '../../components/BanBanner'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Banner.css'

const bannerCode = [
  'import { useState } from "react";',
  'import { Banner, BannerLink } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [open, setOpen] = useState(true);',
  '',
  '  if (!open) return null;',
  '',
  '  return (',
  '    <Banner',
  '      variant="strong"',
  '      tone="primary"',
  '      titleText="Banner Title Here"',
  '      slot={<BannerLink>Button Label</BannerLink>}',
  '      onClose={() => setOpen(false)}',
  '    >',
  '      Enter your banner message here',
  '    </Banner>',
  '  );',
  '}',
].join('\n')

const presetsCode = [
  'import { BannerPresets } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <BannerPresets',
  '      variant="subscribe"',
  '      onAction={() => console.log("Subscribe")}',
  '    />',
  '  );',
  '}',
].join('\n')

const colours = 'Primary 🟣, Neutral ⚪, Success 🟢, Error 🔴, Warning 🟡, Info 🔵'

const bannerProps: DocProp[] = [
  { name: 'Close Button', values: 'True, False', defaultValue: 'true' },
  { name: 'Title', values: 'Text', defaultValue: 'Banner Title Here' },
  { name: 'Description Content', values: 'Text', defaultValue: 'Enter your banner me…' },
  { name: 'Title', values: 'True, False', defaultValue: 'true' },
  { name: 'Description', values: 'True, False', defaultValue: 'true' },
  { name: 'Slot', values: 'Slot', defaultValue: '—' },
  { name: 'Variant', values: 'Strong, Soft, Outline', defaultValue: 'Strong' },
  { name: 'Color', values: colours, defaultValue: 'Primary 🟣' },
]

const presetsProps: DocProp[] = [
  {
    name: 'Variant',
    values: '🟣 - Subscribe, 🟣 - Floating, 🟣 - Trial Subscription, 🟣 - Black Friday Sales, 🟣 - Ne…',
    defaultValue: '🟣 - Subscribe',
  },
]

/** Components / Feedback & Status / Banner (Figma "Banner • Desktop" 36:10234). Section ids are listed in banner.toc.ts. */
export default function BannerPage() {
  const page = findPage(DOCS.banner)!
  const { prev, next } = neighbours(page)
  const [shown, setShown] = useState({ strong: true, soft: true })

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Banner"
        lede="Displays a prominent message, often for announcements, warnings, updates, or promotions."
        chips={['2 components', '30 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="banner">
        <h2 className="docs-h2" id="banner">Banner</h2>
        <p className="docs-p">Strong, Soft and Outline, in six colours.</p>
        <DocExample code={bannerCode} filename="Banner.tsx" stack>
          <BanStage base={1000} scale={0.64}>
            {shown.strong && (
              <BanBanner
                variant="strong"
                slot={<BanLink>Button Label</BanLink>}
                onClose={() => setShown((s) => ({ ...s, strong: false }))}
              />
            )}
            {shown.soft && (
              <BanBanner
                variant="soft"
                slot={<BanLink>Button Label</BanLink>}
                onClose={() => setShown((s) => ({ ...s, soft: false }))}
              />
            )}
          </BanStage>
          {!shown.strong && !shown.soft && (
            <button type="button" className="fb-restore" onClick={() => setShown({ strong: true, soft: true })}>
              Show banners again
            </button>
          )}
        </DocExample>
        <DocPropsTable props={bannerProps} />
      </section>

      <section className="docs-section" aria-labelledby="banner-presets">
        <h2 className="docs-h2" id="banner-presets">Banner / Presets</h2>
        <p className="docs-p">Ready-made banners for announcements and promotions.</p>
        <DocExample code={presetsCode} filename="BannerPresets.tsx" stack>
          <BanStage base={1200} scale={0.5333}>
            <BanPresets variant="subscribe" />
            <BanPresets variant="floating" />
          </BanStage>
        </DocExample>
        <DocPropsTable props={presetsProps} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Banner and Banner / Presets used on this page. Copy the files into your project.</p>
        <DocSource
          label="Banner source"
          files={[
            { name: 'BanBanner.tsx', path: 'docs/components/BanBanner.tsx' },
            { name: 'BanBanner.css', path: 'docs/components/BanBanner.css' },
            { name: 'AltTones.css', path: 'docs/components/AltTones.css' },
            { name: 'AltAlert.tsx', path: 'docs/components/AltAlert.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
