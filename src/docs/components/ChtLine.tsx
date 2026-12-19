import { useId, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { prefersReducedMotion, useInView } from '../../hooks/useInView'
import { ChtCard } from './ChtCard'
import { ChtLegend, ChtLegendItem } from './ChtLegend'
import { ChtTooltip } from './ChtTooltip'
import { CHT_COLORS, formatCompact, niceScale } from './chtScale'
import type { ChtColor } from './chtScale'
import { useChtWidth } from './useChtWidth'
import './ChtChart.css'

export interface ChtSeries {
  name: string
  color: ChtColor
  values: number[]
}

interface ChtLineProps {
  /** Card title. */
  children: ReactNode
  description?: string
  /** Line compares up to three series; Area shows one series with a soft fill. */
  type?: 'line' | 'area'
  series: ChtSeries[]
  /** One x-axis label per data point, e.g. ["W1", "W2", ...]. */
  labels: string[]
  /** Explicit y-axis ticks. Defaults to a nice scale for the data. */
  yTicks?: number[]
  formatValue?: (n: number) => string
}

// Plot geometry from the Figma component (480×220 plot: gridlines at y 10 → 190, plot starts at x 36).
const LEFT = 36
const TOP = 10
const BASE = 190

/** Trend over time in a card. The last point is marked; hover or use the arrow keys to read values. */
export function ChtLine({ children, description, type = 'line', series, labels, yTicks, formatValue = formatCompact }: ChtLineProps) {
  const [inViewRef, inView] = useInView<HTMLDivElement>(0.3)
  const [plotRef, width] = useChtWidth<HTMLDivElement>(480)
  const [hidden, setHidden] = useState<number[]>([])
  const [hover, setHover] = useState<number | null>(null)
  const [focus, setFocus] = useState<number | null>(null)
  const uid = useId()
  const playing = inView && !prefersReducedMotion()
  const title = typeof children === 'string' ? children : 'Line chart'

  const shown = series.map((s, i) => ({ ...s, i })).filter((s) => !hidden.includes(s.i))
  const n = labels.length
  const ticks = yTicks ?? niceScale(Math.max(...series.flatMap((s) => s.values)), 4).ticks
  const yMax = ticks[ticks.length - 1] || 1
  const scale = (BASE - TOP) / yMax
  const plotW = Math.max(width - LEFT, 120)
  const x = (i: number) => LEFT + (n === 1 ? 0 : (i * plotW) / (n - 1))
  const y = (v: number) => BASE - v * scale
  const path = (values: number[]) => values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join('')
  const active = hover ?? focus

  const toggle = (i: number) =>
    setHidden((h) => (h.includes(i) ? h.filter((k) => k !== i) : h.length < series.length - 1 ? [...h, i] : h))

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const idx = Math.round(((e.clientX - rect.left - LEFT) / plotW) * (n - 1))
    setHover(Math.min(n - 1, Math.max(0, idx)))
  }
  const onKey = (e: KeyboardEvent) => {
    const cur = focus ?? n - 1
    if (e.key === 'ArrowRight') setFocus(Math.min(n - 1, cur + 1))
    else if (e.key === 'ArrowLeft') setFocus(Math.max(0, cur - 1))
    else if (e.key === 'Home') setFocus(0)
    else if (e.key === 'End') setFocus(n - 1)
    else if (e.key === 'Escape') setFocus(null)
    else return
    e.preventDefault()
  }

  const tipRows = active === null ? [] : shown.map((s) => ({ color: s.color, label: s.name, value: formatValue(s.values[active]) }))
  const tipTop = active === null ? 0 : Math.min(...shown.map((s) => y(s.values[active])))
  const tipAlign = active === null ? 'center' : x(active) > width - 80 ? 'end' : x(active) < LEFT + 40 ? 'start' : 'center'

  return (
    <ChtCard
      title={children}
      description={description}
      legend={
        <ChtLegend>
          {series.map((s, i) => (
            <ChtLegendItem key={s.name} color={s.color} active={!hidden.includes(i)} onToggle={series.length > 1 ? () => toggle(i) : undefined}>
              {s.name}
            </ChtLegendItem>
          ))}
        </ChtLegend>
      }
    >
      <div
        ref={(el) => {
          plotRef.current = el
          inViewRef.current = el
        }}
        className={`cht-plot cht-focusable${playing ? ' is-playing' : ''}`}
        tabIndex={0}
        role="group"
        aria-label={`${title}. Use the left and right arrow keys to read each point.`}
        aria-describedby={`${uid}-data`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onKeyDown={onKey}
        onBlur={() => setFocus(null)}
      >
        <svg width={width} height={220} viewBox={`0 0 ${width} 220`} aria-hidden="true">
          {ticks.map((t) => (
            <g key={t}>
              <line className="cht-grid" x1={LEFT} x2={width} y1={y(t)} y2={y(t)} />
              <text className="cht-axis" x={29} y={y(t)} textAnchor="end" dominantBaseline="central">
                {formatCompact(t)}
              </text>
            </g>
          ))}
          {labels.map((l, i) => (
            <text className="cht-axis" key={`${l}-${i}`} x={x(i)} y={206} textAnchor="middle" dominantBaseline="central">
              {l}
            </text>
          ))}
          {active !== null && <line className="cht-line__guide" x1={x(active)} x2={x(active)} y1={TOP} y2={BASE} />}
          {shown.map((s, k) => {
            const color = CHT_COLORS[s.color]
            const last = s.values.length - 1
            return (
              <g key={s.name} style={{ '--s': k } as CSSProperties}>
                {type === 'area' && (
                  <path className="cht-line__area" d={`${path(s.values)}L${x(last)} ${BASE}L${x(0)} ${BASE}Z`} fill={color} />
                )}
                <path className="cht-line__path" d={path(s.values)} stroke={color} pathLength={1} />
                {active !== null && active !== last && (
                  <circle className="cht-line__point" cx={x(active)} cy={y(s.values[active])} r={4} stroke={color} />
                )}
                <circle className="cht-line__point" cx={x(last)} cy={y(s.values[last])} r={4} stroke={color} />
              </g>
            )
          })}
        </svg>
        {active !== null && (
          <ChtTooltip floating align={tipAlign} title={labels[active]} rows={tipRows} style={{ left: x(active), top: tipTop }} />
        )}
        <table className="cht-sr" id={`${uid}-data`}>
          <caption>{title}</caption>
          <thead>
            <tr>
              <th scope="col">Period</th>
              {series.map((s) => (
                <th scope="col" key={s.name}>{s.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((l, i) => (
              <tr key={`${l}-${i}`}>
                <th scope="row">{l}</th>
                {series.map((s) => (
                  <td key={s.name}>{formatValue(s.values[i])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChtCard>
  )
}
