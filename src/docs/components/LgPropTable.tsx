import type { CSSProperties } from 'react'
import './LgPropTable.css'

export interface LgPropRow {
  /** First column, shown in the orange code style (Figma "Docs / Prop Row"). */
  name: string
  /** Middle column, secondary text. */
  description: string
  /** Last column, primary text. */
  value: string
}

interface LgPropTableProps {
  /** Header labels: [name column, description column, value column]. */
  columns: [string, string, string]
  rows: LgPropRow[]
  /** Width of the name column in px (Figma: 180). Widen it when the code chips are long so they never clip. */
  nameWidth?: number
  /** Accessible name of the table. */
  label: string
}

/** Property table from Figma's "Docs / Prop Row": fill1 header row, code-style names, bordered 16px-radius frame. */
export function LgPropTable({ columns, rows, nameWidth = 180, label }: LgPropTableProps) {
  return (
    <div className="lg-table" role="table" aria-label={label} style={{ '--lg-name': `${nameWidth}px` } as CSSProperties}>
      <div className="lg-table__scroll">
        <div className="lg-table__inner">
          <div className="lg-table__row lg-table__row--head" role="row">
            {columns.map((c) => (
              <span key={c} className="lg-table__head" role="columnheader">
                {c}
              </span>
            ))}
          </div>
          {rows.map((r) => (
            <div key={r.name} className="lg-table__row" role="row">
              <span className="lg-table__name" role="cell">
                <code className="lg-table__code">{r.name}</code>
              </span>
              <span className="lg-table__desc" role="cell">
                {r.description}
              </span>
              <span className="lg-table__value" role="cell">
                {r.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
