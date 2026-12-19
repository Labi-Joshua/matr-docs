import { useState } from 'react'
import { allColorTokens, downloadColors } from '../pages/foundations/colorsExport'
import type { ColorExportFormat } from '../pages/foundations/colorsExport'
import './ColDownload.css'

const formats: { id: ColorExportFormat; label: string; hint: string }[] = [
  { id: 'css', label: 'CSS', hint: 'CSS variables with light and dark values' },
  { id: 'json', label: 'JSON', hint: 'Design tokens as JSON' },
  { id: 'csv', label: 'CSV', hint: 'Spreadsheet with light and dark hex columns' },
]

/** "Download the colours" bar for the Colors page: every token's light and dark hex as CSS, JSON or CSV. */
export function ColDownload() {
  const [done, setDone] = useState<ColorExportFormat | null>(null)

  const download = (format: ColorExportFormat) => {
    downloadColors(format)
    setDone(format)
    window.setTimeout(() => setDone((d) => (d === format ? null : d)), 1800)
  }

  return (
    <div className="col-dl" role="group" aria-label="Download colours">
      <div className="col-dl__text">
        <p className="col-dl__title">Download the hex values</p>
        <p className="col-dl__sub">All {allColorTokens.length} colour tokens, with their light and dark values.</p>
      </div>
      <div className="col-dl__actions">
        {formats.map((f) => (
          <button key={f.id} type="button" className="col-dl__btn" title={f.hint} aria-label={`Download colours as ${f.label}`} onClick={() => download(f.id)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              {done === f.id ? (
                <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M8 2.5v7.5m0 0L5 7m3 3 3-3M3 12.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
            <span>{done === f.id ? 'Downloaded' : `.${f.id}`}</span>
          </button>
        ))}
      </div>
      <span className="col-dl__live" role="status" aria-live="polite">{done ? `Downloaded matr-studio-colors.${done}` : ''}</span>
    </div>
  )
}
