import coverImage from '../../../assets/patterns/cover.webp'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { TipTooltip, TipTrigger } from '../../components/TipTooltip'
import type { TipArrow } from '../../components/TipTooltip'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Tooltip.css'

const simpleCode = [
  'import { Tooltip } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <Tooltip description="This is a Tooltip Description." />',
  '      <Tooltip description="This is a Tooltip Description." lightVariant />',
  '    </>',
  '  );',
  '}',
].join('\n')

const arrows: { arrow: TipArrow; label: string }[] = [
  { arrow: 'bottom-left', label: 'Bottom Left' },
  { arrow: 'bottom-center', label: 'Bottom Center' },
  { arrow: 'bottom-right', label: 'Bottom Right' },
  { arrow: 'upper-left', label: 'Upper Left' },
  { arrow: 'upper-center', label: 'Upper Center' },
  { arrow: 'upper-right', label: 'Upper Right' },
  { arrow: 'left-center', label: 'Left Center' },
  { arrow: 'right-center', label: 'Right Center' },
]

const arrowsCode = [
  'import { Tooltip } from "@matrstudio/ui";',
  '',
  'const arrows = [',
  '  "bottom-left", "bottom-center", "bottom-right",',
  '  "upper-left", "upper-center", "upper-right",',
  '  "left-center", "right-center",',
  '] as const;',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      {arrows.map((arrow) => (',
  '        <Tooltip key={arrow} arrow={arrow} description="This is a Tooltip Description." />',
  '      ))}',
  '    </>',
  '  );',
  '}',
].join('\n')

const detailedCode = [
  'import { Tooltip } from "@matrstudio/ui";',
  'import { InfoIcon } from "@matrstudio/icons";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <Tooltip',
  '        detailed',
  '        title="Enter Title Here"',
  '        description="This is a Tooltip Description."',
  '        icon={<InfoIcon />}',
  '      />',
  '      <Tooltip',
  '        detailed',
  '        title="Enter Title Here"',
  '        description="This is a Tooltip Description."',
  '        image="/path-cover.webp"',
  '        arrow="bottom-center"',
  '      />',
  '    </>',
  '  );',
  '}',
].join('\n')

const hoverCode = [
  'import { TooltipTrigger } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <TooltipTrigger description="Save to Your paths" arrow="bottom-center">',
  '        <button type="button">Hover or focus me</button>',
  '      </TooltipTrigger>',
  '      <TooltipTrigger description="Opens below the button" arrow="upper-center" lightVariant>',
  '        <button type="button">Below</button>',
  '      </TooltipTrigger>',
  '    </>',
  '  );',
  '}',
].join('\n')

const InfoIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.3" />
    <path d="M8 7.25v3.5M8 5.2v.05" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

/** Components / Feedback & Status / Tooltip (Figma "Tooltip • Desktop" 37:6884). Section ids are listed in tooltip.toc.ts. */
export default function TooltipPage() {
  const page = findPage(DOCS.tooltip)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Tooltip"
        lede="Provides brief contextual information when users hover over or focus on an element for clarity."
        chips={['1 component', '36 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="tooltip">
        <h2 className="docs-h2" id="tooltip">Tooltip</h2>
        <p className="docs-p">Dark or light, with or without an arrow, simple or detailed.</p>
        <DocExample code={simpleCode} filename="Tooltip.tsx">
          <TipTooltip description="This is a Tooltip Description." />
          <TipTooltip description="This is a Tooltip Description." lightVariant />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Title', values: 'Text', defaultValue: 'Enter Title Here' },
            { name: 'Description', values: 'Text', defaultValue: 'This is a Tooltip De…' },
            { name: 'Icon Swap', values: 'Instance swap', defaultValue: '—' },
            { name: 'Icon', values: 'True, False', defaultValue: 'false' },
            { name: 'Image', values: 'True, False', defaultValue: 'false' },
            { name: 'Light Variant', values: 'False, True', defaultValue: 'False' },
            {
              name: 'Arrow',
              values: 'None, Bottom Left, Bottom Center, Bottom Right, Upper Left, Upper Center, Upper Right, L…',
              defaultValue: 'None',
            },
            { name: 'Detailed', values: 'False, True', defaultValue: 'False' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="arrows">
        <h2 className="docs-h2" id="arrows">Arrow positions</h2>
        <p className="docs-p">
          The arrow points from the tooltip to its target. A bottom arrow means the tooltip sits above the target, an upper
          arrow means it sits below, and a left or right arrow places it beside the target.
        </p>
        <DocExample code={arrowsCode} filename="TooltipArrows.tsx">
          <div className="tip-grid">
            {arrows.map(({ arrow, label }) => (
              <figure className="tip-grid__cell" key={arrow}>
                <TipTooltip arrow={arrow} description="This is a Tooltip Description." />
                <figcaption className="tip-grid__label">{label}</figcaption>
              </figure>
            ))}
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="detailed">
        <h2 className="docs-h2" id="detailed">Detailed</h2>
        <p className="docs-p">A title with a longer description, plus an optional icon or image, for richer help text.</p>
        <DocExample code={detailedCode} filename="TooltipDetailed.tsx">
          <div className="tip-grid tip-grid--detailed">
            <TipTooltip detailed title="Enter Title Here" description="This is a Tooltip Description." icon={<InfoIcon />} />
            <TipTooltip
              detailed
              title="Enter Title Here"
              description="This is a Tooltip Description."
              image={coverImage}
              arrow="bottom-center"
            />
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="on-hover">
        <h2 className="docs-h2" id="on-hover">On hover and focus</h2>
        <p className="docs-p">
          Wrap any focusable element. The tooltip appears after a short delay on hover or keyboard focus, is linked to the
          element with <code className="tip-code">aria-describedby</code>, and Escape dismisses it.
        </p>
        <DocExample code={hoverCode} filename="TooltipTrigger.tsx">
          <div className="tip-triggers">
            <TipTrigger description="Save to Your paths" arrow="bottom-center">
              <button type="button" className="tip-demo-btn">Hover or focus me</button>
            </TipTrigger>
            <TipTrigger description="Opens below the button" arrow="upper-center" lightVariant>
              <button type="button" className="tip-demo-btn">Below</button>
            </TipTrigger>
            <TipTrigger detailed title="Detailed tooltip" description="Longer help text can sit under a title." arrow="right-center" icon={<InfoIcon />}>
              <button type="button" className="tip-demo-btn">Beside</button>
            </TipTrigger>
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Tooltip and its hover trigger used on this page.</p>
        <DocSource
          label="Tooltip source"
          files={[
            { name: 'TipTooltip.tsx', path: 'docs/components/TipTooltip.tsx' },
            { name: 'TipTooltip.css', path: 'docs/components/TipTooltip.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
