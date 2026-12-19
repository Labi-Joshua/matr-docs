import { AccAccordion, AccAccordionItem } from '../../components/AccAccordion'
import {
  BoxIcon,
  ClockIcon,
  GlobeIcon,
  ImportIcon,
  LayersIcon,
  PaintbrushIcon,
  ReceiptIcon,
  ShieldIcon,
  SmartphoneIcon,
  ZapIcon,
} from '../../components/AccIcons'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const accordionCode = [
  'import { AccAccordionItem } from "./AccAccordion";',
  'import { BoxIcon } from "./AccIcons";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <AccAccordionItem title="Accordion Title" leadSlot={<BoxIcon />}>',
  '        Accordion content goes here.',
  '      </AccAccordionItem>',
  '      <AccAccordionItem title="Accordion Title" leadSlot={<BoxIcon />} disabled />',
  '    </>',
  '  );',
  '}',
].join('\n')

const blocksCode = [
  'import { AccAccordion, AccAccordionItem } from "./AccAccordion";',
  'import {',
  '  ClockIcon,',
  '  GlobeIcon,',
  '  ImportIcon,',
  '  LayersIcon,',
  '  PaintbrushIcon,',
  '  ReceiptIcon,',
  '  ShieldIcon,',
  '  SmartphoneIcon,',
  '  ZapIcon,',
  '} from "./AccIcons";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      {/* 1. Ghost: flat rows, chevron indicator */}',
  '      <AccAccordion variant="ghost" defaultExpanded={[1]}>',
  '        <AccAccordionItem title="How does the onboarding process work?" leadSlot={<LayersIcon />} />',
  '        <AccAccordionItem title="Can I customize the dashboard layout?" leadSlot={<PaintbrushIcon />}>',
  '          Every widget, panel, and data block can be rearranged, resized, or hidden.',
  '          Save multiple layout presets for different workflows.',
  '        </AccAccordionItem>',
  '        <AccAccordionItem title="What automation features are included?" leadSlot={<ZapIcon />} />',
  '        <AccAccordionItem title="How is sensitive data protected?" leadSlot={<ShieldIcon />} />',
  '        <AccAccordionItem title="Is multi-language support available?" leadSlot={<GlobeIcon />} />',
  '      </AccAccordion>',
  '',
  '      {/* 2. Box: bordered cards, plus / minus indicator */}',
  '      <AccAccordion variant="box" defaultExpanded={[1]}>',
  '        <AccAccordionItem title="What countries do you operate in?" leadSlot={<GlobeIcon />} />',
  '        <AccAccordionItem title="How do refunds work?" leadSlot={<ReceiptIcon />}>',
  '          Approved refunds are processed to the original payment method within 5 business days.',
  '        </AccAccordionItem>',
  '        <AccAccordionItem title="Is there a mobile app available?" leadSlot={<SmartphoneIcon />} />',
  '        <AccAccordionItem title="How long does implementation take?" leadSlot={<ClockIcon />} />',
  '        <AccAccordionItem title="Can I migrate from another provider?" leadSlot={<ImportIcon />} />',
  '      </AccAccordion>',
  '    </>',
  '  );',
  '}',
].join('\n')

/** Components / Data Display / Accordion (Figma "Accordion • Desktop" 38:10340). Section ids are listed in accordion.toc.ts. */
export default function AccordionPage() {
  const page = findPage(DOCS.accordion)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Data Display"
        title="Accordion"
        lede="Organizes content into expandable and collapsible sections for better readability and navigation."
        chips={['2 components', '18 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="accordion">
        <h2 className="docs-h2" id="accordion">Accordion</h2>
        <p className="docs-p">Expanded or collapsed, with optional lead and trail slots.</p>
        <DocExample code={accordionCode} filename="Accordion.tsx" stack>
          <div className="acc-demo">
            <AccAccordionItem title="Accordion Title" leadSlot={<BoxIcon />}>
              Accordion content goes here.
            </AccAccordionItem>
          </div>
          <div className="acc-demo">
            <AccAccordionItem title="Accordion Title" leadSlot={<BoxIcon />} disabled />
          </div>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Nesting', values: 'True, False', defaultValue: 'false' },
            { name: 'Lead Slot', values: 'Slot', defaultValue: '—' },
            { name: 'Trial Slot', values: 'Slot', defaultValue: '—' },
            { name: 'Lead Slot 🎀', values: 'True, False', defaultValue: 'true' },
            { name: 'Trail Slot 🎀', values: 'True, False', defaultValue: 'true' },
            { name: 'Variant', values: 'Default, Disabled', defaultValue: 'Default' },
            { name: 'Expanded', values: 'False, True', defaultValue: 'False' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="accordion-blocks">
        <h2 className="docs-h2" id="accordion-blocks">Accordion / Blocks</h2>
        <p className="docs-p">
          A versatile accordion design, enhanced with slots, offering flexible content organization for a dynamic user
          experience.
        </p>
        <DocExample code={blocksCode} filename="AccordionBlocks.tsx" stack>
          <div className="acc-demo">
            <AccAccordion variant="ghost" defaultExpanded={[1]}>
              <AccAccordionItem title="How does the onboarding process work?" leadSlot={<LayersIcon />} />
              <AccAccordionItem title="Can I customize the dashboard layout?" leadSlot={<PaintbrushIcon />}>
                Every widget, panel, and data block can be rearranged, resized, or hidden. Save multiple layout presets
                for different workflows.
              </AccAccordionItem>
              <AccAccordionItem title="What automation features are included?" leadSlot={<ZapIcon />} />
              <AccAccordionItem title="How is sensitive data protected?" leadSlot={<ShieldIcon />} />
              <AccAccordionItem title="Is multi-language support available?" leadSlot={<GlobeIcon />} />
            </AccAccordion>
          </div>
          <div className="acc-demo">
            <AccAccordion variant="box" defaultExpanded={[1]}>
              <AccAccordionItem title="What countries do you operate in?" leadSlot={<GlobeIcon />} />
              <AccAccordionItem title="How do refunds work?" leadSlot={<ReceiptIcon />}>
                Approved refunds are processed to the original payment method within 5 business days.
              </AccAccordionItem>
              <AccAccordionItem title="Is there a mobile app available?" leadSlot={<SmartphoneIcon />} />
              <AccAccordionItem title="How long does implementation take?" leadSlot={<ClockIcon />} />
              <AccAccordionItem title="Can I migrate from another provider?" leadSlot={<ImportIcon />} />
            </AccAccordion>
          </div>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Slots', values: 'Slot', defaultValue: '—' },
            {
              name: 'Variant',
              values: '1. Ghost - Setup & Security, 2. Box - Billing & Support, 3. Open - Product Specs, 4. Tab…',
              defaultValue: '1. Ghost - Setup & S…',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the Accordion used on this page. Copy the files into your project: the component, its
          styles and the icon set.
        </p>
        <DocSource
          label="Accordion source"
          files={[
            { name: 'AccAccordion.tsx', path: 'docs/components/AccAccordion.tsx' },
            { name: 'AccAccordion.css', path: 'docs/components/AccAccordion.css' },
            { name: 'AccIcons.tsx', path: 'docs/components/AccIcons.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
