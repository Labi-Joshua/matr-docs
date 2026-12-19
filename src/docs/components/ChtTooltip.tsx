import type { CSSProperties, ReactNode } from 'react'
import { CHT_COLORS } from './chtScale'
import type { ChtColor } from './chtScale'
import './ChtChart.css'

export interface ChtTooltipRow {
  color: ChtColor
  label: ReactNode
  value: ReactNode
}

interface ChtTooltipProps {
  /** Heading of the hovered point, e.g. a date or week. */
  title: ReactNode
  rows: ChtTooltipRow[]
  /** Position the tooltip over a chart (absolute, pointer-events none) instead of showing it inline. */
  floating?: boolean
  /** When floating, which side to anchor to so the tooltip stays inside its chart. */
  align?: 'center' | 'start' | 'end'
  style?: CSSProperties
  id?: string
}

/** Hover detail for a data point: shows the point, the series and the value. Inverts the theme (white on dark, dark on light). */
export function ChtTooltip({ title, rows, floating = false, align = 'center', style, id }: ChtTooltipProps) {
  return (
    <div id={id} role="tooltip" className={`cht-tooltip${floating ? ' cht-tooltip--float' : ''}`} data-align={align} style={style}>
      <p className="cht-tooltip__title">{title}</p>
      {rows.map((row, i) => (
        <div className="cht-tooltip__row" key={i}>
          <span className="cht-legend__swatch" style={{ background: CHT_COLORS[row.color] }} aria-hidden="true" />
          <span className="cht-tooltip__label">{row.label}</span>
          <span className="cht-tooltip__value">{row.value}</span>
        </div>
      ))}
    </div>
  )
}
