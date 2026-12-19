import { useRef, useState } from 'react'
import './SreTable.css'

export interface SreRow {
  /** Text shown in the code-style chip in the first column. */
  code: string
  /** When set, the chip is a button that copies this string (e.g. the real token name). */
  copy?: string
  /** The two remaining columns. */
  cells: [string, string]
}

interface SreTableProps {
  /** Accessible name for the table. */
  label: string
  /** Column headings, in order. */
  head: [string, string, string]
  rows: SreRow[]
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Clipboard API can be blocked (insecure context, permissions): fall back to a hidden textarea.
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

function Chip({ code, copy }: { code: string; copy?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)
  if (!copy) return <span className="sre-chip">{code}</span>
  const onClick = async () => {
    if (!(await copyText(copy))) return
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1400)
  }
  return (
    <span className="sre-chipwrap">
      <button type="button" className="sre-chip sre-chip--copy" onClick={onClick} aria-label={`Copy token name ${copy}`} title={`Copy “${copy}”`}>
        {code}
      </button>
      <span className="sre-chip__tip" role="status" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </span>
  )
}

/**
 * Token reference table shared by the Spacing, Radius and Effects pages (Figma "Table" built from "Docs / Prop Row"):
 * 16px-radius soft border, a fill1 header row, 14px rows with a code-style chip in the first column. On narrow screens each
 * row stacks (chip, then the two values with their column names).
 */
export function SreTable({ label, head, rows }: SreTableProps) {
  return (
    <div className="sre-table" role="table" aria-label={label}>
      <div className="sre-row sre-row--head" role="row">
        {head.map((h) => (
          <div key={h} className="sre-head" role="columnheader">
            {h}
          </div>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.code} className="sre-row" role="row">
          <div className="sre-cell sre-cell--code" role="cell">
            <Chip code={r.code} copy={r.copy} />
          </div>
          <div className="sre-cell sre-cell--mid" role="cell" data-label={head[1]}>
            {r.cells[0]}
          </div>
          <div className="sre-cell sre-cell--end" role="cell" data-label={head[2]}>
            {r.cells[1]}
          </div>
        </div>
      ))}
    </div>
  )
}
