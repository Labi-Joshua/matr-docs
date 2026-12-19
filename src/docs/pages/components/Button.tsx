import type { ReactNode } from 'react'
import appleLogo from '../../../assets/docs/components/button/apple-logo.svg'
import boxLead from '../../../assets/docs/components/button/box-lead.svg'
import boxTrail from '../../../assets/docs/components/button/box-trail.svg'
import circleCheck from '../../../assets/docs/components/button/circle-check.svg'
import circleX from '../../../assets/docs/components/button/circle-x.svg'
import storeText from '../../../assets/docs/components/button/store-text.svg'
import xIcon from '../../../assets/docs/components/button/x.svg'
import { BtnCodeArea } from '../../components/BtnCodeArea'
import { DocButton } from '../../components/DocButton'
import { DocSource } from '../../components/DocBlocks'
import { MaskIcon } from '../../components/Icon'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Button.css'

const installTabs = [
  { label: 'npm', code: 'npm install @matrstudio/ui' },
  { label: 'pnpm', code: 'pnpm add @matrstudio/ui' },
  { label: 'yarn', code: 'yarn add @matrstudio/ui' },
  { label: 'bun', code: 'bun add @matrstudio/ui' },
]

const anatomyCode = [
  'import { Button } from "@matrstudio/ui";',
  '',
  'export default function StartLesson() {',
  '  return (',
  '    <Button variant="strong" color="neutral" size="40">',
  '      Start learning',
  '    </Button>',
  '  );',
  '}',
].join('\n')

const variantsCode = [
  'import { Button } from "@matrstudio/ui";',
  '',
  'export default function Variants() {',
  '  return (',
  '    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>',
  '      <Button variant="strong" color="neutral">Strong</Button>',
  '      <Button variant="soft" color="primary">Soft</Button>',
  '      <Button variant="outline" color="neutral">Outline</Button>',
  '      <Button variant="ghost" color="neutral">Ghost</Button>',
  '    </div>',
  '  );',
  '}',
].join('\n')

const sizesCode = [
  'import { Button } from "@matrstudio/ui";',
  '',
  'export default function Sizes() {',
  '  return (',
  '    <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>',
  ...[28, 32, 36, 40, 44, 48].map((s) => `      <Button size="${s}">${s}</Button>`),
  '    </div>',
  '  );',
  '}',
].join('\n')

const figmaProps = [
  { name: 'Color', values: 'Primary, Neutral, Destructive', def: 'Primary' },
  { name: 'Variant', values: 'Strong, Soft, Outline, Ghost', def: 'Strong' },
  { name: 'Size', values: '28, 32, 36, 40, 44, 48', def: '36' },
  { name: 'State', values: 'Default, Hover, Focused, Disabled', def: 'Default' },
  { name: 'Icon Only Button', values: 'True, False', def: 'False' },
  { name: 'Lead Icon', values: 'On, Off (with icon swap)', def: 'On' },
  { name: 'Trail Icon', values: 'On, Off (with icon swap)', def: 'On' },
  { name: 'Label', values: 'Text', def: 'Button Label' },
]

const apiProps = [
  { name: 'variant', values: '"strong" | "soft" | "outline" | "ghost"', def: '"strong"' },
  { name: 'color', values: '"primary" | "neutral" | "destructive"', def: '"primary"' },
  { name: 'size', values: '28 | 32 | 36 | 40 | 44 | 48', def: '36' },
  { name: 'leadIcon', values: 'ReactNode', def: '—' },
  { name: 'trailIcon', values: 'ReactNode', def: '—' },
  { name: 'iconOnly', values: 'boolean', def: 'false' },
  { name: 'disabled', values: 'boolean', def: 'false' },
  { name: 'asChild', values: 'boolean', def: 'false' },
]

const accessibility = [
  'Write labels as a clear verb: “Start lesson”, not “Click here”.',
  'Icon-only buttons need a tooltip and an accessible name.',
  'The Focused state shows a visible ring. Never remove it.',
  'If a button is disabled, explain why nearby, for example with a hint under the form.',
]

const keys: { keys: string[]; text: string }[] = [
  { keys: ['Space'], text: 'Activates the button.' },
  { keys: ['Enter'], text: 'Activates the button.' },
  { keys: ['Tab'], text: 'Moves focus to the next focusable element.' },
  { keys: ['Shift', 'Tab'], text: 'Moves focus to the previous focusable element.' },
]

const leadBox = <MaskIcon src={boxLead} size={20} />
const trailBox = <MaskIcon src={boxTrail} size={20} />

function PropTable({ head, rows, mono = false, label }: { head: [string, string, string]; rows: { name: string; values: string; def: string }[]; mono?: boolean; label: string }) {
  return (
    <div className={`btn-table${mono ? ' btn-table--mono' : ''}`} role="table" aria-label={label}>
      <div className="btn-table__row btn-table__row--head" role="row">
        <span role="columnheader" className="btn-table__name">{head[0]}</span>
        <span role="columnheader" className="btn-table__values">{head[1]}</span>
        <span role="columnheader" className="btn-table__def">{head[2]}</span>
      </div>
      {rows.map((r) => (
        <div className="btn-table__row" role="row" key={r.name}>
          <span role="cell" className="btn-table__name"><code className="btn-table__code">{r.name}</code></span>
          <span role="cell" className="btn-table__values">{r.values}</span>
          <span role="cell" className="btn-table__def">{r.def}</span>
        </div>
      ))}
    </div>
  )
}

/** Preview panel (top) + attached code area (bottom), as in the Figma "Example". */
function Example({ children, code, filename, align = 'center' }: { children: ReactNode; code: string; filename: string; align?: 'center' | 'end' }) {
  return (
    <div className="btn-example">
      <div className={`btn-example__preview btn-example__preview--${align}`}>{children}</div>
      <BtnCodeArea attached tabs={[{ label: filename, code }]} />
    </div>
  )
}

function Heading({ id, children }: { id: string; children: ReactNode }) {
  return <h2 className="docs-h2" id={id}>{children}</h2>
}

function FamilyCard({ title, desc, children, wide = false }: { title: string; desc: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={`btn-family__card${wide ? ' btn-family__card--wide' : ''}`}>
      <div className="btn-family__preview">{children}</div>
      <div className="btn-family__text">
        <h3 className="btn-family__title">{title}</h3>
        <p className="btn-family__desc">{desc}</p>
      </div>
    </div>
  )
}

const GoogleG = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
    <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
  </svg>
)

const mask = (src: string) => {
  const v = `url("${src.replace(/"/g, '%22')}")`
  return { WebkitMaskImage: v, maskImage: v }
}

/** Components > Actions & Forms > Button (Figma "Button • Desktop" 13:2432). Section ids are listed in button.toc.ts. */
export default function ButtonPage() {
  const page = findPage(DOCS.button)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Button</h1>
        <p className="docs-lede">Lets users take actions and make choices quickly with a single click or tap for interaction.</p>
        <div className="btn-meta">
          <span className="btn-badge btn-badge--green">Stable</span>
          <span className="btn-badge">4 variants</span>
          <span className="btn-badge">6 sizes</span>
        </div>
      </header>

      <div className="btn-hero" aria-label="Button preview">
        <DocButton variant="strong" color="neutral" size={40}>Start learning</DocButton>
        <DocButton variant="outline" color="neutral" size={40}>Save for later</DocButton>
        <DocButton variant="soft" color="primary" size={40}>Preview path</DocButton>
      </div>

      <section className="docs-section" aria-labelledby="installation">
        <Heading id="installation">Installation</Heading>
        <p className="docs-p">Install the component library from your package manager.</p>
        <BtnCodeArea tabs={installTabs} plain />
      </section>

      <section className="docs-section" aria-labelledby="anatomy">
        <Heading id="anatomy">Anatomy</Heading>
        <p className="docs-p">Import the component and give it a variant, colour and size.</p>
        <BtnCodeArea tabs={[{ label: 'StartLesson.tsx', code: anatomyCode }]} />
      </section>

      <section className="docs-section" aria-labelledby="variants">
        <Heading id="variants">Variants</Heading>
        <p className="docs-p">
          Strong is the main action on a screen. Soft and Outline are secondary actions, and Ghost is for low-emphasis actions
          like Cancel. Matr Studio uses the dark Neutral Strong button as its primary action.
        </p>
        <Example code={variantsCode} filename="Variants.tsx">
          {[
            { label: 'Strong', variant: 'strong', color: 'neutral' },
            { label: 'Soft', variant: 'soft', color: 'primary' },
            { label: 'Outline', variant: 'outline', color: 'neutral' },
            { label: 'Ghost', variant: 'ghost', color: 'neutral' },
          ].map((v) => (
            <div className="btn-variant" key={v.label}>
              <DocButton variant={v.variant as 'strong'} color={v.color as 'neutral'} size={40}>{v.label}</DocButton>
              <span className="btn-variant__label">{v.label}</span>
            </div>
          ))}
        </Example>
      </section>

      <section className="docs-section" aria-labelledby="sizes">
        <Heading id="sizes">Sizes</Heading>
        <p className="docs-p">
          Six sizes from 28 to 48. Use 40 in forms and dialogs, 36 in dense tables and toolbars, and 48 for hero calls to action
          on matrstudio.com.
        </p>
        <Example code={sizesCode} filename="Sizes.tsx" align="end">
          {([28, 32, 36, 40, 44, 48] as const).map((s) => (
            <DocButton key={s} variant="strong" color="neutral" size={s}>{s}</DocButton>
          ))}
        </Example>
      </section>

      <section className="docs-section" aria-labelledby="button-family">
        <Heading id="button-family">Button family</Heading>
        <p className="docs-p">
          The Button page in the design system holds seven related components. Use Button / Primary unless a case below fits
          better.
        </p>
        <div className="btn-family">
          <FamilyCard title="Button / Primary" desc="The everyday button: four variants, three colours and six sizes.">
            <DocButton variant="strong" color="primary" size={36} leadIcon={leadBox} trailIcon={trailBox}>Button Label</DocButton>
          </FamilyCard>
          <FamilyCard title="Button / Group" desc="Multiple related buttons grouped into a single layout, allowing users to select actions efficiently.">
            <div className="btn-group" role="group" aria-label="Button group example">
              <DocButton variant="outline" color="neutral" size={36}>Button 1</DocButton>
              <DocButton variant="outline" color="neutral" size={36}>Button 2</DocButton>
              <DocButton variant="outline" color="neutral" size={36}>Button 3</DocButton>
            </div>
          </FamilyCard>
          <FamilyCard title="Button / Link" desc="A button styled as a text link, for low-emphasis actions inside content.">
            <button type="button" className="btn-link">Button Label</button>
          </FamilyCard>
          <FamilyCard title="Button / Compact" desc="A small icon button for tight spaces such as toolbars and table rows.">
            <button type="button" className="btn-compact" aria-label="Close"><MaskIcon src={xIcon} size={16} /></button>
          </FamilyCard>
          <FamilyCard title="Button / Social" desc="Sign in or continue with a third-party account.">
            <DocButton variant="outline" color="neutral" size={36} leadIcon={<GoogleG />}>Continue with Google</DocButton>
          </FamilyCard>
          <FamilyCard title="Button / Fancy" desc="A more expressive button for marketing moments on matrstudio.com.">
            <button type="button" className="btn-fancy">
              <MaskIcon src={boxLead} size={20} />
              <span className="btn-fancy__label">Button Label</span>
              <MaskIcon src={boxTrail} size={20} />
            </button>
          </FamilyCard>
          <FamilyCard wide title="Button / App Store & Google Play" desc="Store badges for linking to native apps.">
            <button type="button" className="btn-store" aria-label="Download on the App Store">
              <span className="btn-store__apple" style={mask(appleLogo)} />
              <span className="btn-store__text" style={mask(storeText)} />
            </button>
          </FamilyCard>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="figma-properties">
        <Heading id="figma-properties">Figma properties</Heading>
        <p className="docs-p">Every property on the Button / Primary component in Figma.</p>
        <PropTable label="Figma properties" head={['Property', 'Values', 'Default']} rows={figmaProps} />
      </section>

      <section className="docs-section" aria-labelledby="api-reference">
        <Heading id="api-reference">API reference</Heading>
        <p className="docs-p">
          Props for the Button component in code. It renders a native button element and passes through any other button
          attributes.
        </p>
        <PropTable label="API reference" head={['Prop', 'Type', 'Default']} rows={apiProps} mono />
      </section>

      <section className="docs-section" aria-labelledby="usage">
        <Heading id="usage">Usage</Heading>
        <div className="btn-dodont">
          <div className="btn-dodont__card">
            <div className="btn-dodont__preview">
              <DocButton variant="outline" color="neutral" size={40}>Cancel</DocButton>
              <DocButton variant="strong" color="neutral" size={40}>Submit for review</DocButton>
            </div>
            <div className="btn-dodont__caption">
              <MaskIcon src={circleCheck} size={18} className="btn-dodont__icon btn-dodont__icon--do" />
              <div className="btn-dodont__copy">
                <p className="btn-dodont__title btn-dodont__title--do">Do</p>
                <p className="btn-dodont__text">Use one Strong button for the main action on a screen, with Outline or Ghost for the rest.</p>
              </div>
            </div>
          </div>
          <div className="btn-dodont__card">
            <div className="btn-dodont__preview">
              <DocButton variant="strong" color="neutral" size={40}>Save draft</DocButton>
              <DocButton variant="strong" color="neutral" size={40}>Submit for review</DocButton>
            </div>
            <div className="btn-dodont__caption">
              <MaskIcon src={circleX} size={18} className="btn-dodont__icon btn-dodont__icon--dont" />
              <div className="btn-dodont__copy">
                <p className="btn-dodont__title btn-dodont__title--dont">Don’t</p>
                <p className="btn-dodont__text">Don’t put two Strong buttons side by side; people can’t tell which one matters.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="accessibility">
        <Heading id="accessibility">Accessibility</Heading>
        <ul className="btn-a11y">
          {accessibility.map((t) => (
            <li key={t} className="btn-a11y__item">
              <span className="btn-a11y__dot" aria-hidden="true">•</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <h3 className="docs-h3 btn-keyboard__title">Keyboard interactions</h3>
        <div className="btn-table btn-keys" role="table" aria-label="Keyboard interactions">
          <div className="btn-table__row btn-table__row--head" role="row">
            <span role="columnheader" className="btn-table__name">Key</span>
            <span role="columnheader" className="btn-table__values">Description</span>
          </div>
          {keys.map((k) => (
            <div className="btn-table__row" role="row" key={k.keys.join('+')}>
              <span role="cell" className="btn-table__name btn-keys__cell">
                {k.keys.map((key) => (
                  <kbd className="btn-kbd" key={key}>{key}</kbd>
                ))}
              </span>
              <span role="cell" className="btn-table__values">{k.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section" aria-labelledby="source">
        <Heading id="source">Source</Heading>
        <p className="docs-p">The complete source of the Button used on this page. Copy the files into your project.</p>
        <DocSource
          label="Button source"
          files={[
            { name: 'DocButton.tsx', path: 'docs/components/DocButton.tsx' },
            { name: 'DocButton.css', path: 'docs/components/DocButton.css' },
            // DocButton.css is written against these theme variables (--text, --bg-base, --primary-key, ...), so the
            // button only renders correctly with them loaded.
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
