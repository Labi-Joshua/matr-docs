import { useId, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { prefersReducedMotion, useInView } from '../../hooks/useInView'
import { ChtCard } from './ChtCard'
import { ChtLegend, ChtLegendItem } from './ChtLegend'
import { ChtTooltip } from './ChtTooltip'
import { niceScale } from './chtScale'
import { useChtWidth } from './useChtWidth'
import './ChtChart.css'

export interface ChtBarDatum {
  label: string
  value: number
}

interface ChtBarProps {
  /** Card title. */
  children: ReactNode
  description?: string
  /** Vertical for values over time (the selected bar uses the strong primary colour); Horizontal as a ranked bar list. */
  orientation?: 'vertical' | 'horizontal'
  data: ChtBarDatum[]
  /** Series name shown in the legend and tooltip (vertical only). */
  seriesName?: string
  /** Appended to axis labels and values, e.g. "h" or "%". */
  unit?: string
  /** Vertical: which bar starts selected (defaults to the last one). */
  defaultSelected?: number
  /** Vertical: explicit y-axis ticks, for example [0, 2, 4, 6]. Defaults to a nice scale. */
  yTicks?: number[]
  /** Horizontal: the value that fills a whole track. Defaults to the largest value. */
  max?: number
}

// Plot geometry from the Figma component (480×220 plot: gridlines at y 10 → 190, bars 28 wide, 6px rounded tops).
const LEFT = 32
const TOP = 10
const BASE = 190
const BAR_W = 28
const RADIUS = 6

function barPath(x: number, y: number, w: number) {
  const r = Math.min(RADIUS, w / 2, BASE - y)
  return `M${x} ${BASE}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${BASE}Z`
}

/** Bar chart in a card: vertical for values over time, horizontal as a ranked list. */
export function ChtBar({
  children,
  description,
  orientation = 'vertical',
  data,
  seriesName = 'Value',
  unit = '',
  defaultSelected,
  yTicks,
  max,
}: ChtBarProps) {
  const [inViewRef, inView] = useInView<HTMLDivElement>(0.3)
  const [plotRef, width] = useChtWidth<HTMLDivElement>(480)
  const [selected, setSelected] = useState(defaultSelected ?? data.length - 1)
  const [hover, setHover] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const uid = useId()
  const playing = inView && !prefersReducedMotion()
  const title = typeof children === 'string' ? children : 'Bar chart'

  if (orientation === 'horizontal') {
    const top = max ?? Math.max(...data.map((d) => d.value))
    return (
      <ChtCard title={children} description={description}>
        <div ref={inViewRef} className={playing ? 'is-playing' : undefined}>
          <ul className="cht-hbars" aria-label={title}>
            {data.map((d, i) => (
              <li className="cht-hbar" key={d.label} style={{ '--i': i } as React.CSSProperties}>
                <span className="cht-hbar__label">{d.label}</span>
                <span
                  className="cht-hbar__track"
                  role="img"
                  aria-label={`${d.label}: ${d.value}${unit}`}
                >
                  <span className="cht-hbar__fill" style={{ width: `${Math.min(100, (d.value / top) * 100)}%` }} />
                </span>
                <span className="cht-hbar__value">
                  {d.value}
                  {unit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </ChtCard>
    )
  }

  const ticks = yTicks ?? niceScale(Math.max(...data.map((d) => d.value)), 3).ticks
  const yMax = ticks[ticks.length - 1] || 1
  const scale = (BASE - TOP) / yMax
  const plotW = Math.max(width - LEFT, 120)
  const colW = plotW / data.length
  const barW = Math.min(BAR_W, colW * 0.62)
  const colX = (i: number) => LEFT + colW * (i + 0.5)
  const barY = (v: number) => BASE - v * scale
  const active = hover ?? focused

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelected(i)
    }
  }

  return (
    <ChtCard
      title={children}
      description={description}
      legend={
        <ChtLegend>
          <ChtLegendItem color="primary">{seriesName}</ChtLegendItem>
        </ChtLegend>
      }
    >
      <div
        ref={(el) => {
          plotRef.current = el
          inViewRef.current = el
        }}
        className={`cht-plot${playing ? ' is-playing' : ''}`}
        onPointerLeave={() => setHover(null)}
      >
        <svg width={width} height={220} viewBox={`0 0 ${width} 220`} role="group" aria-label={`${title}. Select a bar to highlight it.`} aria-describedby={`${uid}-data`}>
          {ticks.map((t) => (
            <g key={t}>
              <line className="cht-grid" x1={LEFT} x2={width} y1={BASE - t * scale} y2={BASE - t * scale} />
              <text className="cht-axis" x={26} y={BASE - t * scale} textAnchor="end" dominantBaseline="central">
                {t}
                {unit}
              </text>
            </g>
          ))}
          {data.map((d, i) => (
            <g key={d.label}>
              <g
                className={`cht-bar${i === selected ? ' is-selected' : ''}`}
                style={{ '--i': i } as React.CSSProperties}
                tabIndex={0}
                role="button"
                aria-pressed={i === selected}
                aria-label={`${d.label}: ${d.value}${unit}`}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => onKey(e, i)}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setFocused(i)}
                onBlur={() => setFocused(null)}
              >
                {/* a wider invisible target makes thin bars easy to hover */}
                <rect x={colX(i) - colW / 2} y={TOP} width={colW} height={BASE - TOP} fill="transparent" />
                <path className="cht-bar__rect" d={barPath(colX(i) - barW / 2, barY(d.value), barW)} />
              </g>
              <text className="cht-axis" x={colX(i)} y={206} textAnchor="middle" dominantBaseline="central">
                {d.label}
              </text>
            </g>
          ))}
        </svg>
        {active !== null && data[active] && (
          <ChtTooltip
            floating
            title={data[active].label}
            rows={[{ color: 'primary', label: seriesName, value: `${data[active].value}${unit}` }]}
            style={{ left: colX(active), top: barY(data[active].value) }}
          />
        )}
        <table className="cht-sr" id={`${uid}-data`}>
          <caption>{title}</caption>
          <thead>
            <tr>
              <th scope="col">Label</th>
              <th scope="col">{seriesName}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>
                  {d.value}
                  {unit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChtCard>
  )
}
