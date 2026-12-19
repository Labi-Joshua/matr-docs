import { useEffect, useState } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { PrgCircular, PrgLinear } from '../../components/PrgProgress'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './ProgressBar.css'

const linearCode = [
  'import { ProgressBar } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <ProgressBar',
  '        variant="detailed"',
  '        label="Label"',
  '        value={50}',
  '        description="Enter info description here"',
  '      />',
  '      <ProgressBar variant="simplified" value={50} />',
  '    </>',
  '  );',
  '}',
].join('\n')

const circularCode = [
  'import { ProgressBarCircular } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <ProgressBarCircular size={40} value={0} />',
  '      <ProgressBarCircular size={40} value={0} variant="semi-circle" />',
  '    </>',
  '  );',
  '}',
].join('\n')

const sizesCode = [
  'import { ProgressBarCircular } from "@matrstudio/ui";',
  '',
  'const sizes = [40, 60, 80, 128] as const;',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      {sizes.map((size) => (',
  '        <ProgressBarCircular key={size} size={size} value={75} showSubLabel subLabel="Complete" />',
  '      ))}',
  '    </>',
  '  );',
  '}',
].join('\n')

const liveCode = [
  'import { useEffect, useState } from "react";',
  'import { ProgressBar, ProgressBarCircular } from "@matrstudio/ui";',
  '',
  'export function Example() {',
  '  const [value, setValue] = useState(25);',
  '  const [running, setRunning] = useState(false);',
  '',
  '  useEffect(() => {',
  '    if (!running) return;',
  '    const id = window.setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 5)), 300);',
  '    return () => window.clearInterval(id);',
  '  }, [running]);',
  '',
  '  return (',
  '    <>',
  '      <ProgressBar label="Uploading" value={value} description="Keep this tab open" />',
  '      <ProgressBarCircular size={80} value={value} />',
  '      <input',
  '        type="range"',
  '        min={0}',
  '        max={100}',
  '        value={value}',
  '        aria-label="Progress"',
  '        onChange={(e) => setValue(Number(e.target.value))}',
  '      />',
  '      <button onClick={() => setRunning((r) => !r)}>{running ? "Pause" : "Animate"}</button>',
  '      <ProgressBar variant="simplified" indeterminate />',
  '    </>',
  '  );',
  '}',
].join('\n')

const sizes = [40, 60, 80, 128] as const

/** Components / Feedback & Status / Progress Bar (Figma "Progress Bar • Desktop" 37:10195). Section ids are listed in progressBar.toc.ts. */
export default function ProgressBarPage() {
  const page = findPage(DOCS.progressBar)!
  const { prev, next } = neighbours(page)
  const [value, setValue] = useState(25)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 5)), 300)
    return () => window.clearInterval(id)
  }, [running])

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Feedback & Status"
        title="Progress Bar"
        lede="Shows how far along a task is, as a bar or a ring, so people know what to expect."
        chips={['2 components', '42 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="progress-bar">
        <h2 className="docs-h2" id="progress-bar">Progress Bar</h2>
        <p className="docs-p">Detailed or simplified linear progress.</p>
        <DocExample code={linearCode} filename="ProgressBar.tsx" stack>
          <PrgLinear variant="detailed" value={50} />
          <PrgLinear variant="simplified" value={50} />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Label Text', values: 'Text', defaultValue: 'Label' },
            { name: 'Sub Label Text', values: 'Text', defaultValue: '50%' },
            { name: 'Description Text', values: 'Text', defaultValue: 'Enter info descripti…' },
            { name: 'Description', values: 'True, False', defaultValue: 'true' },
            { name: 'Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Percentage', values: 'True, False', defaultValue: 'true' },
            { name: 'Variant', values: 'Detailed, Simplified', defaultValue: 'Detailed' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="circular">
        <h2 className="docs-h2" id="circular">Progress Bar / Circular</h2>
        <p className="docs-p">Displays task completion as a circular visual indicator.</p>
        <DocExample code={circularCode} filename="ProgressBarCircular.tsx">
          <PrgCircular size={40} value={0} />
          <PrgCircular size={40} value={0} variant="semi-circle" />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'SubLabel Text', values: 'Text', defaultValue: 'Label' },
            { name: 'SubLabel', values: 'True, False', defaultValue: 'true' },
            { name: 'Percentage Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Variant', values: '⭕ Circular, 🌗 Semi-Circle', defaultValue: '⭕ Circular' },
            { name: 'Size', values: '40, 60, 80, 128', defaultValue: '40' },
            { name: 'Progress', values: '0%, 25%, 50%, 75%, 100%', defaultValue: '0%' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="sizes">
        <h2 className="docs-h2" id="sizes">Circular sizes and progress</h2>
        <p className="docs-p">Four sizes. From 80 pixels up, a sub label can sit under the percentage.</p>
        <DocExample code={sizesCode} filename="ProgressBarSizes.tsx">
          <div className="prg-sizes">
            {sizes.map((size) => (
              <PrgCircular key={size} size={size} value={75} showSubLabel subLabel="Complete" />
            ))}
          </div>
          <div className="prg-sizes">
            {[0, 25, 50, 75, 100].map((v) => (
              <PrgCircular key={v} size={60} value={v} variant="semi-circle" />
            ))}
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="live">
        <h2 className="docs-h2" id="live">Try it</h2>
        <p className="docs-p">
          Drag the slider or press Animate. The bars have <code className="prg-code">role=&quot;progressbar&quot;</code> and update
          <code className="prg-code">aria-valuenow</code>; the last bar is indeterminate, for when the duration is unknown.
        </p>
        <DocExample code={liveCode} filename="ProgressDemo.tsx" stack>
          <div className="prg-live">
            <div className="prg-live__bars">
              <PrgLinear label="Uploading" value={value} description="Keep this tab open" />
              <PrgLinear variant="simplified" indeterminate />
            </div>
            <PrgCircular size={80} value={value} />
            <div className="prg-live__controls">
              <label className="prg-live__range">
                <span>Progress</span>
                <input type="range" min={0} max={100} value={value} onChange={(e) => setValue(Number(e.target.value))} />
              </label>
              <button type="button" className="prg-live__btn" onClick={() => setRunning((r) => !r)} aria-pressed={running}>
                {running ? 'Pause' : 'Animate'}
              </button>
            </div>
          </div>
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the linear and circular progress bars used on this page.</p>
        <DocSource
          label="Progress bar source"
          files={[
            { name: 'PrgProgress.tsx', path: 'docs/components/PrgProgress.tsx' },
            { name: 'PrgProgress.css', path: 'docs/components/PrgProgress.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
