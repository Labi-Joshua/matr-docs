import { useState } from 'react'
import { BdgBadge, BdgBadgeGroup, BdgNested } from '../../components/BdgBadge'
import { bdgAvatars } from '../../components/bdgAvatars'
import type { BdgColor, BdgVariant } from '../../components/BdgBadge'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Badge.css'

const badgeCode = [
  'import { Badge } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <Badge dot color="neutral" variant="soft" size={20}>Label</Badge>',
  '      <Badge dot color="primary" variant="soft" size={20}>Label</Badge>',
  '      <Badge dot color="red" variant="soft" size={20}>Label</Badge>',
  '      <Badge dot color="orange" variant="soft" size={20}>Label</Badge>',
  '    </>',
  '  );',
  '}',
].join('\n')

const variantsCode = [
  'import { Badge } from "@matrstudio/ui";',
  '',
  'const variants = ["soft", "strong", "outline", "neutral"] as const;',
  'const colors = ["primary", "red", "orange", "amber", "green", "emerald", "blue", "purple"] as const;',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      {variants.map((variant) => (',
  '        <div key={variant}>',
  '          {colors.map((color) => (',
  '            <Badge key={color} dot color={color} variant={variant}>',
  '              {color}',
  '            </Badge>',
  '          ))}',
  '        </div>',
  '      ))}',
  '    </>',
  '  );',
  '}',
].join('\n')

const leadingCode = [
  'import { Badge } from "@matrstudio/ui";',
  'import { StarIcon } from "@matrstudio/icons";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <Badge dot color="green" variant="soft">Dot</Badge>',
  '      <Badge icon={<StarIcon />} color="amber" variant="soft">Icon</Badge>',
  '      <Badge emoji="🎉" color="fuchsia" variant="soft">Emoji</Badge>',
  '      <Badge avatar="/avatar.webp" variant="outline">Avatar</Badge>',
  '      <Badge flag={<NigeriaFlag />} variant="outline">Flag</Badge>',
  '    </>',
  '  );',
  '}',
].join('\n')

const sizesCode = [
  'import { Badge } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <Badge dot color="emerald" variant="soft" size={20}>Size 20</Badge>',
  '      <Badge dot color="emerald" variant="soft" size={24}>Size 24</Badge>',
  '      <Badge dot color="emerald" variant="soft" size={28}>Size 28</Badge>',
  '    </>',
  '  );',
  '}',
].join('\n')

const groupCode = [
  'import { useState } from "react";',
  'import { BadgeGroup } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [labels, setLabels] = useState(["Label", "Label", "Label"]);',
  '',
  '  return (',
  '    <>',
  '      <BadgeGroup size={24} labels={labels} onAdd={() => setLabels([...labels, "Label"])} />',
  '      <BadgeGroup size={20} labels={labels} />',
  '      <BadgeGroup size={28} labels={labels} />',
  '    </>',
  '  );',
  '}',
].join('\n')

const nestedCode = [
  'import { BadgeGroupNested } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <BadgeGroupNested label="Label" description="Description" color="neutral" />',
  '      <BadgeGroupNested label="Label" description="Description" color="red" />',
  '      <BadgeGroupNested label="Label" description="Description" color="orange" />',
  '      <BadgeGroupNested label="Label" description="Description" color="amber" />',
  '    </>',
  '  );',
  '}',
].join('\n')

const StarIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="m8 2.2 1.7 3.6 3.9.5-2.9 2.7.8 3.9L8 11l-3.5 1.9.8-3.9L2.4 6.3l3.9-.5L8 2.2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
)

const NigeriaFlag = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <clipPath id="bdg-ng"><circle cx="8" cy="8" r="7.2" /></clipPath>
    <g clipPath="url(#bdg-ng)">
      <rect width="16" height="16" fill="#fff" />
      <rect width="5.4" height="16" fill="#1da54a" />
      <rect x="10.6" width="5.4" height="16" fill="#1da54a" />
    </g>
  </svg>
)

const showcaseColors: BdgColor[] = ['primary', 'red', 'orange', 'amber', 'green', 'emerald', 'blue', 'purple']
const showcaseVariants: BdgVariant[] = ['soft', 'strong', 'outline', 'neutral']

/** Components / Feedback & Status / Badge (Figma "Badge • Desktop" 37:8397). Section ids are listed in badge.toc.ts. */
export default function BadgePage() {
  const page = findPage(DOCS.badge)!
  const { prev, next } = neighbours(page)
  const [labels, setLabels] = useState(['Label', 'Label', 'Label'])

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Badge"
        lede="Short labels that highlight a status, category or count, in a range of colours and sizes."
        chips={['3 components', '303 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="badge">
        <h2 className="docs-h2" id="badge">Badge</h2>
        <p className="docs-p">
          Soft, Strong, Outline and Neutral in every utility colour, three sizes, with dots, icons, avatars, flags or emoji.
        </p>
        <DocExample code={badgeCode} filename="Badge.tsx">
          <BdgBadge dot color="neutral" variant="soft" size={20} />
          <BdgBadge dot color="primary" variant="soft" size={20} />
          <BdgBadge dot color="red" variant="soft" size={20} />
          <BdgBadge dot color="orange" variant="soft" size={20} />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Dot', values: 'True, False', defaultValue: 'true' },
            { name: 'Emoji', values: 'True, False', defaultValue: 'false' },
            { name: 'Avatar', values: 'True, False', defaultValue: 'false' },
            { name: 'Icon', values: 'True, False', defaultValue: 'false' },
            { name: 'Flag', values: 'True, False', defaultValue: 'false' },
            { name: 'Dot', values: 'True, False', defaultValue: 'false' },
            { name: 'Icon', values: 'True, False', defaultValue: 'false' },
            { name: 'Emoji', values: 'True, False', defaultValue: 'false' },
            { name: 'Avatar', values: 'True, False', defaultValue: 'false' },
            { name: 'Flag', values: 'True, False', defaultValue: 'false' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="variants">
        <h2 className="docs-h2" id="variants">Variants and colours</h2>
        <p className="docs-p">Four variants across the utility colours. Soft is the default for status; Strong is for emphasis.</p>
        <DocExample code={variantsCode} filename="BadgeVariants.tsx" stack>
          <div className="bdg-matrix">
            {showcaseVariants.map((variant) => (
              <div className="bdg-matrix__row" key={variant}>
                <span className="bdg-matrix__label">{variant}</span>
                <div className="bdg-matrix__badges">
                  {showcaseColors.map((color) => (
                    <BdgBadge key={color} dot color={color} variant={variant}>{color}</BdgBadge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="leading">
        <h2 className="docs-h2" id="leading">Dots, icons, avatars, flags and emoji</h2>
        <p className="docs-p">One optional leading element, chosen with a single prop.</p>
        <DocExample code={leadingCode} filename="BadgeLeading.tsx">
          <BdgBadge dot color="green" variant="soft">Dot</BdgBadge>
          <BdgBadge icon={<StarIcon />} color="amber" variant="soft">Icon</BdgBadge>
          <BdgBadge emoji="🎉" color="fuchsia" variant="soft">Emoji</BdgBadge>
          <BdgBadge avatar={bdgAvatars[0]} variant="outline">Avatar</BdgBadge>
          <BdgBadge flag={<NigeriaFlag />} variant="outline">Flag</BdgBadge>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="sizes">
        <h2 className="docs-h2" id="sizes">Sizes</h2>
        <p className="docs-p">20, 24 and 28 pixels tall.</p>
        <DocExample code={sizesCode} filename="BadgeSizes.tsx">
          <BdgBadge dot color="emerald" variant="soft" size={20}>Size 20</BdgBadge>
          <BdgBadge dot color="emerald" variant="soft" size={24}>Size 24</BdgBadge>
          <BdgBadge dot color="emerald" variant="soft" size={28}>Size 28</BdgBadge>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="badge-group">
        <h2 className="docs-h2" id="badge-group">Badge Group</h2>
        <p className="docs-p">Badges grouped with a label.</p>
        <DocExample code={groupCode} filename="BadgeGroup.tsx">
          <BdgBadgeGroup size={24} labels={labels} onAdd={() => setLabels((l) => (l.length < 6 ? [...l, 'Label'] : l))} />
          <BdgBadgeGroup size={20} labels={labels} />
          <BdgBadgeGroup size={28} labels={labels} />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Slots', values: 'Slot', defaultValue: '—' },
            { name: 'Size', values: '24, 20, 28', defaultValue: '20' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="badge-group-nested">
        <h2 className="docs-h2" id="badge-group-nested">Badge Group / Nested</h2>
        <p className="docs-p">A badge nested inside a badge, for a category and a status together.</p>
        <DocExample code={nestedCode} filename="BadgeGroupNested.tsx">
          <BdgNested color="neutral" />
          <BdgNested color="red" />
          <BdgNested color="orange" />
          <BdgNested color="amber" />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Edit Label', values: 'Text', defaultValue: 'Description' },
            { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
            { name: 'Icon', values: 'True, False', defaultValue: 'true' },
            {
              name: 'Color',
              values: '⚪ Neutral, 🔴 Red, 🍊 Orange, 🟠 Amber, 🟡 Yellow, 🍏 Neon, 🟢 Green, 🟩 Emerald, 🦠 Tea…',
              defaultValue: '⚪ Neutral',
            },
            { name: 'Variant', values: 'Outline, Soft, Strong, Neutral', defaultValue: 'Neutral' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Badge, Badge Group and nested badge used on this page.</p>
        <DocSource
          label="Badge source"
          files={[
            { name: 'BdgBadge.tsx', path: 'docs/components/BdgBadge.tsx' },
            { name: 'BdgBadge.css', path: 'docs/components/BdgBadge.css' },
            { name: 'bdgAvatars.ts', path: 'docs/components/bdgAvatars.ts' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
