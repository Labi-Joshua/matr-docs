import type { CSSProperties } from 'react'
import './TypRow.css'

export interface TypStyle {
  /** Style name shown in the label column, e.g. "Heading 1 / Semibold". */
  name: string
  /** Size / line height shown under the name, e.g. "64 / 72". */
  metrics: string
  /** Heading styles use the header font family, body styles the body font family. */
  family: 'header' | 'body'
  /** Rendered size, line height and letter spacing in px; weight as a CSS number. */
  size: number
  lineHeight: number
  weight: number
  tracking: number
  uppercase?: boolean
}

/**
 * One type style sample (Figma "Heading 1 / Semibold" … "Body 14 / Capitalized"): the sample line set in the real style on
 * the left, a 180px label column (style name + size / line height) on the right, a soft divider underneath. Letter spacing
 * is emitted in em so it scales when the sample shrinks on phones.
 */
export function TypRow({ style, text }: { style: TypStyle; text: string }) {
  const vars = {
    '--fs': `${style.size}px`,
    '--lh': `${style.lineHeight}px`,
    '--lhr': style.lineHeight / style.size,
    '--fw': style.weight,
    '--ls': `${+(style.tracking / style.size).toFixed(5)}em`,
    '--ff': style.family === 'header' ? 'var(--font-header)' : 'var(--font-body)',
    '--tt': style.uppercase ? 'uppercase' : 'none',
  } as CSSProperties
  return (
    <div className="typ-row" style={vars}>
      <p className="typ-row__sample">{text}</p>
      <div className="typ-row__meta">
        <p className="typ-row__name">{style.name}</p>
        <p className="typ-row__metrics">{style.metrics}</p>
      </div>
    </div>
  )
}
