import { useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { StpStepper } from '../../components/StpStepper'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Stepper.css'

const steps = [1, 2, 3, 4, 5].map((n) => ({ title: `Step ${n}`, description: 'Insert description here' }))

const horizontalCode = [
  'import { useState } from "react";',
  'import { Stepper } from "@matrstudio/ui";',
  '',
  'const steps = [',
  '  { title: "Step 1", description: "Insert description here" },',
  '  { title: "Step 2", description: "Insert description here" },',
  '  { title: "Step 3", description: "Insert description here" },',
  '  { title: "Step 4", description: "Insert description here" },',
  '  { title: "Step 5", description: "Insert description here" },',
  '];',
  '',
  'export function Example() {',
  '  const [current, setCurrent] = useState(2);',
  '',
  '  return (',
  '    <>',
  '      <Stepper',
  '        orientation="horizontal"',
  '        variant="bar"',
  '        size="medium"',
  '        steps={steps}',
  '        current={current}',
  '        onStepChange={setCurrent}',
  '      />',
  '      <Stepper',
  '        orientation="horizontal"',
  '        variant="dot"',
  '        size="medium"',
  '        steps={steps}',
  '        current={current}',
  '        onStepChange={setCurrent}',
  '      />',
  '    </>',
  '  );',
  '}',
].join('\n')

const verticalCode = [
  'import { useState } from "react";',
  'import { Stepper } from "@matrstudio/ui";',
  '',
  'const steps = [',
  '  { title: "Step 1", description: "Insert description here" },',
  '  { title: "Step 2", description: "Insert description here" },',
  '  { title: "Step 3", description: "Insert description here" },',
  '  { title: "Step 4", description: "Insert description here" },',
  '  { title: "Step 5", description: "Insert description here" },',
  '];',
  '',
  'export function Example() {',
  '  const [current, setCurrent] = useState(2);',
  '  const common = { orientation: "vertical", size: "medium", steps, current, onStepChange: setCurrent } as const;',
  '',
  '  return (',
  '    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>',
  '      <div style={{ height: 350 }}><Stepper {...common} variant="bar" /></div>',
  '      <div style={{ height: 500, width: 174 }}><Stepper {...common} variant="dot" /></div>',
  '      <div style={{ height: 500, width: 174 }}><Stepper {...common} variant="bullet" /></div>',
  '      <div style={{ height: 500, width: 174 }}><Stepper {...common} variant="icon" /></div>',
  '    </div>',
  '  );',
  '}',
].join('\n')

const stepperProps = [
  { name: 'Slot', values: 'Slot', defaultValue: '—' },
  { name: 'Variant', values: '📊 Bar, ➖ Bullet, ⚪ Dot, ⚙️ Icon, 🔢 Number, 📃 Progress Menu', defaultValue: '⚪ Dot' },
  { name: 'Size', values: 'Medium, Small', defaultValue: 'Medium' },
]

export default function StepperPage() {
  const page = findPage(DOCS.stepper)!
  const { prev, next } = neighbours(page)
  const [hCurrent, setHCurrent] = useState(2)
  const [vCurrent, setVCurrent] = useState(2)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Navigation"
        title="Stepper"
        lede="Visual component used to guide users through a sequential process or workflow represented as a series of steps or stages."
        chips={['2 components', '24 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="stepper-horizontal">
        <h2 className="docs-h2" id="stepper-horizontal">Stepper / Horizontal</h2>
        <p className="docs-p">Bar, bullet, dot, icon, number and progress-menu styles in two sizes.</p>
        <DocExample code={horizontalCode} filename="StepperHorizontal.tsx" stack>
          <div className="stp-demo stp-demo--h">
            <StpStepper orientation="horizontal" variant="bar" steps={steps} current={hCurrent} onStepChange={setHCurrent} />
          </div>
          <div className="stp-demo stp-demo--h">
            <StpStepper orientation="horizontal" variant="dot" steps={steps} current={hCurrent} onStepChange={setHCurrent} />
          </div>
        </DocExample>
        <DocPropsTable props={stepperProps} />
      </section>

      <section className="docs-section" aria-labelledby="stepper-vertical">
        <h2 className="docs-h2" id="stepper-vertical">Stepper / Vertical</h2>
        <p className="docs-p">The same styles, stacked vertically.</p>
        <DocExample code={verticalCode} filename="StepperVertical.tsx">
          <div className="stp-demo stp-demo--v350">
            <StpStepper orientation="vertical" variant="bar" steps={steps} current={vCurrent} onStepChange={setVCurrent} />
          </div>
          <div className="stp-demo stp-demo--v500">
            <StpStepper orientation="vertical" variant="dot" steps={steps} current={vCurrent} onStepChange={setVCurrent} />
          </div>
          <div className="stp-demo stp-demo--v500">
            <StpStepper orientation="vertical" variant="bullet" steps={steps} current={vCurrent} onStepChange={setVCurrent} />
          </div>
          <div className="stp-demo stp-demo--v500">
            <StpStepper orientation="vertical" variant="icon" steps={steps} current={vCurrent} onStepChange={setVCurrent} />
          </div>
        </DocExample>
        <DocPropsTable props={stepperProps} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Stepper used on this page. Copy the files into your project.</p>
        <DocSource
          label="Stepper source"
          files={[
            { name: 'StpStepper.tsx', path: 'docs/components/StpStepper.tsx' },
            { name: 'StpStepper.css', path: 'docs/components/StpStepper.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
