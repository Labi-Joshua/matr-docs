import './TypSizeTable.css'

export interface TypSizeRow {
  style: string
  sizes: string
  lineHeight: string
}

interface TypSizeTableProps {
  head: [string, string, string]
  rows: TypSizeRow[]
  /** Accessible name for the table and its scroll container. */
  label: string
}

/**
 * Property-style table (Figma "Docs / Prop Row"): 16px-radius soft border, header row on fill1 (13/18 SemiBold secondary),
 * style names in a code chip, a flexible values column and a 120px line-height column. A real <table>; on phones it
 * scrolls inside its own container (keyboard focusable) instead of widening the page.
 */
export function TypSizeTable({ head, rows, label }: TypSizeTableProps) {
  return (
    <div className="typ-table" role="region" aria-label={label} tabIndex={0}>
      <table className="typ-table__table">
        <colgroup>
          <col className="typ-table__col typ-table__col--name" />
          <col />
          <col className="typ-table__col typ-table__col--last" />
        </colgroup>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.style}>
              <th scope="row"><code className="typ-table__code">{r.style}</code></th>
              <td className="typ-table__sizes">{r.sizes}</td>
              <td className="typ-table__lh">{r.lineHeight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
