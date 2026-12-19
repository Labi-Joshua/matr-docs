import { useId, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { prefersReducedMotion, useInView } from '../../hooks/useInView'
import { ChtCard } from './ChtCard'
import { ChtLegendItem } from './ChtLegend'
import { ChtTooltip } from './ChtTooltip'
import { CHT_COLORS, polar, ringSegment } from './chtScale'
import type { ChtColor } from './chtScale'
import './ChtChart.css'

export interface ChtDonutSegment {
  label: string
  /** Relative size; shares are value / sum of all values. */
  value: number
  color: ChtColor
}

interface ChtDonutProps {
  /** Card title. */
  children: ReactNode
  description?: string
  segments: ChtDonutSegment[]
  /** Centre text, e.g. "1,284". Defaults to the sum of the values. */
  total?: string
  totalLabel?: string
}

// Ring from the Figma component: 140px across, 19.6px thick, a small gap between segments.
const SIZE = 140
const C = SIZE / 2
const R_OUT = 70
const R_IN = 50.4
const GAP_DEG = 2

/** Part-to-whole in a card, with a total in the centre and a breakdown list. Keep to five segments or fewer. */
export function ChtDonut({ children, description, segments, total, totalLabel = 'total' }: ChtDonutProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3)
  const [hover, setHover] = useState<number | null>(null)
  const [focus, setFocus] = useState<number | null>(null)
  const uid = useId()
  const playing = inView && !prefersReducedMotion()
  const sum = segments.reduce((a, s) => a + s.value, 0)
  const share = (v: number) => v / sum
  const pct = (v: number) => `${Math.round(share(v) * 100)}%`
  const active = hover ?? focus
  const title = typeof children === 'string' ? children : 'Donut chart'

  const arcs = segments.map((s, i) => {
    const before = segments.slice(0, i).reduce((a, x) => a + share(x.value), 0)
    const start = before * 360 + GAP_DEG / 2
    const end = (before + share(s.value)) * 360 - GAP_DEG / 2
    return { start, end, mid: (start + end) / 2 }
  })

  return (
    <ChtCard title={children} description={description} width={400}>
      <div ref={ref} className={`cht-donut__body${playing ? ' is-playing' : ''}`}>
        <div className={`cht-donut__ring${active !== null ? ' has-active' : ''}`}>
          <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="group" aria-label={`${title}. ${segments.map((s) => `${s.label} ${pct(s.value)}`).join(', ')}`}>
            <circle cx={C} cy={C} r={(R_OUT + R_IN) / 2} fill="none" stroke="var(--bg-fill2)" strokeWidth={R_OUT - R_IN} />
            {segments.map((s, i) => (
              <path
                key={s.label}
                className={`cht-donut__seg${active === i ? ' is-active' : ''}`}
                style={{ '--i': i } as CSSProperties}
                d={ringSegment(C, C, R_OUT, R_IN, arcs[i].start, arcs[i].end)}
                fill={CHT_COLORS[s.color]}
                tabIndex={0}
                role="img"
                aria-label={`${s.label}: ${pct(s.value)}`}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setFocus(i)}
                onBlur={() => setFocus(null)}
              />
            ))}
          </svg>
          <div className="cht-donut__center" aria-hidden="true">
            <span className="cht-donut__total">{total ?? sum.toLocaleString('en-US')}</span>
            <span className="cht-donut__total-label">{totalLabel}</span>
          </div>
          {active !== null && (() => {
            const [px, py] = polar(C, C, (R_OUT + R_IN) / 2, arcs[active].mid)
            return (
              <ChtTooltip
                floating
                id={`${uid}-tip`}
                title={segments[active].label}
                rows={[{ color: segments[active].color, label: 'Share', value: pct(segments[active].value) }]}
                style={{ left: px, top: py }}
              />
            )
          })()}
        </div>
        <ul className={`cht-donut__list${active !== null ? ' has-active' : ''}`} aria-label={`${title} breakdown`}>
          {segments.map((s, i) => (
            <li
              key={s.label}
              className={`cht-donut__row${active === i ? ' is-active' : ''}`}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <ChtLegendItem color={s.color}>{s.label}</ChtLegendItem>
              <span className="cht-donut__value">{pct(s.value)}</span>
            </li>
          ))}
        </ul>
      </div>
    </ChtCard>
  )
}
