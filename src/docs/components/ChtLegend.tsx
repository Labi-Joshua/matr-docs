import type { ReactNode } from 'react'
import { CHT_COLORS } from './chtScale'
import type { ChtColor } from './chtScale'
import './ChtChart.css'

interface ChtLegendItemProps {
  /** Series colour: Primary, Blue, Green, Amber, Purple or Neutral. */
  color?: ChtColor
  children: ReactNode
  /** Makes the item a toggle button (used to show or hide a series). */
  onToggle?: () => void
  /** For toggle items: whether the series is currently shown. */
  active?: boolean
}

/** Series key for charts. The swatch colour matches the series colour in the plot. */
export function ChtLegendItem({ color = 'primary', children, onToggle, active = true }: ChtLegendItemProps) {
  const swatch = <span className="cht-legend__swatch" style={{ background: CHT_COLORS[color] }} aria-hidden="true" />
  if (onToggle) {
    return (
      <button type="button" className={`cht-legend__item${active ? '' : ' is-off'}`} aria-pressed={active} onClick={onToggle}>
        {swatch}
        {children}
      </button>
    )
  }
  return (
    <span className="cht-legend__item">
      {swatch}
      {children}
    </span>
  )
}

/** A row of legend items. */
export function ChtLegend({ children }: { children: ReactNode }) {
  return <div className="cht-legend">{children}</div>
}
