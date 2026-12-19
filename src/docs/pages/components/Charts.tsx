import { useState } from 'react'
import { ChtBar } from '../../components/ChtBar'
import type { ChtBarDatum } from '../../components/ChtBar'
import { ChtDonut } from '../../components/ChtDonut'
import { ChtLegend, ChtLegendItem } from '../../components/ChtLegend'
import { ChtLine } from '../../components/ChtLine'
import { ChtMetricCard } from '../../components/ChtMetricCard'
import { ChtTooltip } from '../../components/ChtTooltip'
import type { ChtColor } from '../../components/chtScale'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const hours: ChtBarDatum[] = [
  { label: 'Mon', value: 2.5 },
  { label: 'Tue', value: 4 },
  { label: 'Wed', value: 1.5 },
  { label: 'Thu', value: 5 },
  { label: 'Fri', value: 3.5 },
  { label: 'Sat', value: 6 },
  { label: 'Sun', value: 2 },
]
const topics: ChtBarDatum[] = [
  { label: 'UI/UX', value: 42 },
  { label: 'Brand', value: 24 },
  { label: 'Product', value: 18 },
  { label: 'SEO', value: 10 },
  { label: 'Social media', value: 6 },
]
const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
const weekly = [
  { name: 'Lessons', color: 'primary' as const, values: [12, 18, 15, 24, 22, 30, 27, 35] },
  { name: 'Saves', color: 'blue' as const, values: [6, 9, 11, 10, 14, 13, 18, 20] },
]
const learners = [{ name: 'Active learners', color: 'primary' as const, values: [320, 410, 520, 480, 640, 760, 820, 980] }]
const resources = [
  { label: 'Video', value: 56, color: 'primary' as const },
  { label: 'Article', value: 32, color: 'blue' as const },
  { label: 'Tool', value: 12, color: 'amber' as const },
]
const legendColors: ChtColor[] = ['primary', 'blue', 'green', 'amber']

// ----- complete, runnable usage snippets (each imports the real components listed under "Source") -----

const metricCode = `import { ChtMetricCard } from "./ChtMetricCard";

export function Example() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
      <ChtMetricCard value="128" caption="vs previous 7 days" trend="up" delta="12%">
        Lessons completed
      </ChtMetricCard>
      <ChtMetricCard value="128" caption="vs previous 7 days" trend="down" delta="4%">
        Lessons completed
      </ChtMetricCard>
      <ChtMetricCard value="128" caption="vs previous 7 days" trend="neutral" delta="0%">
        Lessons completed
      </ChtMetricCard>
    </div>
  );
}`

const barCode = `import { ChtBar } from "./ChtBar";
import type { ChtBarDatum } from "./ChtBar";

const hours: ChtBarDatum[] = [
  { label: "Mon", value: 2.5 },
  { label: "Tue", value: 4 },
  { label: "Wed", value: 1.5 },
  { label: "Thu", value: 5 },
  { label: "Fri", value: 3.5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 2 },
];

const topics: ChtBarDatum[] = [
  { label: "UI/UX", value: 42 },
  { label: "Brand", value: 24 },
  { label: "Product", value: 18 },
  { label: "SEO", value: 10 },
  { label: "Social media", value: 6 },
];

export function Example() {
  return (
    <>
      <ChtBar
        description="Hours per day, this week"
        orientation="vertical"
        data={hours}
        seriesName="Hours"
        unit="h"
        defaultSelected={5}
        yTicks={[0, 2, 4, 6]}
      >
        Learning time
      </ChtBar>
      <ChtBar description="Hours per day, this week" orientation="horizontal" data={topics} unit="%" max={47}>
        Learning time
      </ChtBar>
    </>
  );
}`

const lineCode = `import { ChtLine } from "./ChtLine";

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];

const weekly = [
  { name: "Lessons", color: "primary" as const, values: [12, 18, 15, 24, 22, 30, 27, 35] },
  { name: "Saves", color: "blue" as const, values: [6, 9, 11, 10, 14, 13, 18, 20] },
];

const learners = [
  { name: "Active learners", color: "primary" as const, values: [320, 410, 520, 480, 640, 760, 820, 980] },
];

export function Example() {
  return (
    <>
      <ChtLine description="Lessons completed and resources saved" type="line" series={weekly} labels={weeks}>
        Weekly activity
      </ChtLine>
      <ChtLine
        description="Lessons completed and resources saved"
        type="area"
        series={learners}
        labels={weeks}
        yTicks={[0, 400, 800, 1200]}
      >
        Weekly activity
      </ChtLine>
    </>
  );
}`

const donutCode = `import { ChtDonut } from "./ChtDonut";

const resources = [
  { label: "Video", value: 56, color: "primary" as const },
  { label: "Article", value: 32, color: "blue" as const },
  { label: "Tool", value: 12, color: "amber" as const },
];

export function Example() {
  return (
    <ChtDonut description="Resources by type" segments={resources} total="1,284" totalLabel="resources">
      Resource index
    </ChtDonut>
  );
}`

const legendCode = `import { useState } from "react";
import { ChtLegend, ChtLegendItem } from "./ChtLegend";
import type { ChtColor } from "./chtScale";

const colors: ChtColor[] = ["primary", "blue", "green", "amber"];

export function Example() {
  const [off, setOff] = useState<ChtColor[]>([]);
  const toggle = (c: ChtColor) => setOff((o) => (o.includes(c) ? o.filter((k) => k !== c) : [...o, c]));
  return (
    <ChtLegend>
      {colors.map((c) => (
        <ChtLegendItem key={c} color={c} active={!off.includes(c)} onToggle={() => toggle(c)}>
          Label
        </ChtLegendItem>
      ))}
    </ChtLegend>
  );
}`

const tooltipCode = `import { ChtTooltip } from "./ChtTooltip";

export function Example() {
  return (
    <ChtTooltip
      title="Wed, 18 Nov"
      rows={[{ color: "primary", label: "Lessons done", value: "5" }]}
    />
  );
}`

// ----- Figma properties (copied literally, including the truncated defaults) -----

const metricProps: DocProp[] = [
  { name: 'Label', values: 'Text', defaultValue: 'Lessons completed' },
  { name: 'Value', values: 'Text', defaultValue: '128' },
  { name: 'Caption', values: 'Text', defaultValue: 'vs previous 7 days' },
  { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
  { name: 'Trend', values: 'Up, Down, Neutral', defaultValue: 'Up' },
]
const barProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'Learning time' },
  { name: 'Description', values: 'Text', defaultValue: 'Hours per day, this …' },
  { name: 'Orientation', values: 'Vertical, Horizontal', defaultValue: 'Vertical' },
]
const lineProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'Weekly activity' },
  { name: 'Description', values: 'Text', defaultValue: 'Lessons completed an…' },
  { name: 'Type', values: 'Line, Area', defaultValue: 'Line' },
]
const donutProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'Resource index' },
  { name: 'Description', values: 'Text', defaultValue: 'Resources by type' },
  { name: 'Total', values: 'Text', defaultValue: '1,284' },
  { name: 'Total Label', values: 'Text', defaultValue: 'resources' },
]
const legendProps: DocProp[] = [
  { name: 'Label', values: 'Text', defaultValue: 'Label' },
  { name: 'Color', values: 'Primary, Blue, Green, Amber, Purple, Neutral', defaultValue: 'Primary' },
]
const tooltipProps: DocProp[] = [
  { name: 'Title', values: 'Text', defaultValue: 'Wed, 18 Nov' },
  { name: 'Label', values: 'Text', defaultValue: 'Lessons done' },
  { name: 'Value', values: 'Text', defaultValue: '5' },
]

/** Live legend: click an item to dim it (the same toggle the charts use to hide a series). */
function LegendDemo() {
  const [off, setOff] = useState<ChtColor[]>([])
  const toggle = (c: ChtColor) => setOff((o) => (o.includes(c) ? o.filter((k) => k !== c) : [...o, c]))
  return (
    <ChtLegend>
      {legendColors.map((c) => (
        <ChtLegendItem key={c} color={c} active={!off.includes(c)} onToggle={() => toggle(c)}>
          Label
        </ChtLegendItem>
      ))}
    </ChtLegend>
  )
}

/** Components / Data Display / Charts (Figma "Charts • Desktop" 39:10296). Section ids are listed in charts.toc.ts. */
export default function ChartsPage() {
  const page = findPage(DOCS.charts)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Data Display"
        title="Charts"
        lede="Charts for learner progress and the admin metrics dashboard. Every chart sits in a card with a title, description and legend, and uses theme colours so it works in light and dark mode. Primary orange is the main series; Blue and Amber are supporting series."
        chips={['6 components', '15 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="metric-card">
        <h2 className="docs-h2" id="metric-card">Chart / Metric Card</h2>
        <p className="docs-p">Single KPI with a change badge. Used on the learner profile and the admin metrics dashboard.</p>
        <DocExample code={metricCode} filename="ChartMetricCard.tsx">
          <ChtMetricCard value="128" caption="vs previous 7 days" trend="up" delta="12%">Lessons completed</ChtMetricCard>
          <ChtMetricCard value="128" caption="vs previous 7 days" trend="down" delta="4%">Lessons completed</ChtMetricCard>
          <ChtMetricCard value="128" caption="vs previous 7 days" trend="neutral" delta="0%">Lessons completed</ChtMetricCard>
        </DocExample>
        <DocPropsTable props={metricProps} />
      </section>

      <section className="docs-section" aria-labelledby="bar">
        <h2 className="docs-h2" id="bar">Chart / Bar</h2>
        <p className="docs-p">
          Vertical for values over time (the latest or selected bar uses primary/key), Horizontal as a ranked bar list.
        </p>
        <DocExample code={barCode} filename="ChartBar.tsx" stack>
          <ChtBar description="Hours per day, this week" orientation="vertical" data={hours} seriesName="Hours" unit="h" defaultSelected={5} yTicks={[0, 2, 4, 6]}>
            Learning time
          </ChtBar>
          <ChtBar description="Hours per day, this week" orientation="horizontal" data={topics} unit="%" max={47}>
            Learning time
          </ChtBar>
        </DocExample>
        <DocPropsTable props={barProps} />
      </section>

      <section className="docs-section" aria-labelledby="line">
        <h2 className="docs-h2" id="line">Chart / Line</h2>
        <p className="docs-p">Line compares up to three series; Area shows one series with a soft fill. The last point is marked.</p>
        <DocExample code={lineCode} filename="ChartLine.tsx" stack>
          <ChtLine description="Lessons completed and resources saved" type="line" series={weekly} labels={weeks}>
            Weekly activity
          </ChtLine>
          <ChtLine description="Lessons completed and resources saved" type="area" series={learners} labels={weeks} yTicks={[0, 400, 800, 1200]}>
            Weekly activity
          </ChtLine>
        </DocExample>
        <DocPropsTable props={lineProps} />
      </section>

      <section className="docs-section" aria-labelledby="donut">
        <h2 className="docs-h2" id="donut">Chart / Donut</h2>
        <p className="docs-p">Part-to-whole with a total in the centre and a breakdown list. Keep to five segments or fewer.</p>
        <DocExample code={donutCode} filename="ChartDonut.tsx">
          <ChtDonut description="Resources by type" segments={resources} total="1,284" totalLabel="resources">
            Resource index
          </ChtDonut>
        </DocExample>
        <DocPropsTable props={donutProps} />
      </section>

      <section className="docs-section" aria-labelledby="legend-item">
        <h2 className="docs-h2" id="legend-item">Chart / Legend Item</h2>
        <p className="docs-p">Series key for charts. Colour matches the series colour in the plot.</p>
        <DocExample code={legendCode} filename="ChartLegendItem.tsx">
          <LegendDemo />
        </DocExample>
        <DocPropsTable props={legendProps} />
      </section>

      <section className="docs-section" aria-labelledby="tooltip">
        <h2 className="docs-h2" id="tooltip">Chart / Tooltip</h2>
        <p className="docs-p">Hover detail for a data point. Shows the point, series and value.</p>
        <DocExample code={tooltipCode} filename="ChartTooltip.tsx">
          <ChtTooltip title="Wed, 18 Nov" rows={[{ color: 'primary', label: 'Lessons done', value: '5' }]} />
        </DocExample>
        <DocPropsTable props={tooltipProps} />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the charts used on this page. Copy the files into your project; the shared files are used
          by every chart.
        </p>
        <h3 className="docs-h3">Shared</h3>
        <DocSource
          label="Shared chart source"
          files={[
            { name: 'chtScale.ts', path: 'docs/components/chtScale.ts' },
            { name: 'ChtChart.css', path: 'docs/components/ChtChart.css' },
            { name: 'ChtCard.tsx', path: 'docs/components/ChtCard.tsx' },
            { name: 'ChtLegend.tsx', path: 'docs/components/ChtLegend.tsx' },
            { name: 'ChtTooltip.tsx', path: 'docs/components/ChtTooltip.tsx' },
            { name: 'useChtWidth.ts', path: 'docs/components/useChtWidth.ts' },
            { name: 'useInView.ts', path: 'hooks/useInView.ts' },
          ]}
        />
        <h3 className="docs-h3">Metric Card</h3>
        <DocSource
          label="Metric card source"
          files={[
            { name: 'ChtMetricCard.tsx', path: 'docs/components/ChtMetricCard.tsx' },
            { name: 'ChtIcons.tsx', path: 'docs/components/ChtIcons.tsx' },
          ]}
        />
        <h3 className="docs-h3">Bar</h3>
        <DocSource label="Bar chart source" files={[{ name: 'ChtBar.tsx', path: 'docs/components/ChtBar.tsx' }]} />
        <h3 className="docs-h3">Line and Area</h3>
        <DocSource label="Line chart source" files={[{ name: 'ChtLine.tsx', path: 'docs/components/ChtLine.tsx' }]} />
        <h3 className="docs-h3">Donut</h3>
        <DocSource label="Donut chart source" files={[{ name: 'ChtDonut.tsx', path: 'docs/components/ChtDonut.tsx' }]} />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
