import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../../theme'
import type { ColorToken } from '../pages/foundations/colors.data'
import './ColSwatch.css'

interface ColSwatchProps {
  token: ColorToken
  /** Swatch width in px (Figma: 104 for role tokens, 72 for utility colours). */
  width?: number
}

/**
 * One colour chip with its token name underneath (Figma "Swatches"). It shows the token's value for the current
 * site theme, like the Figma swatches that are bound to the variable. Click or Enter copies the hex value.
 */
export function ColSwatch({ token, width = 104 }: ColSwatchProps) {
  const theme = useTheme()
  const value = theme === 'light' ? token.light : token.dark
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      /* clipboard unavailable (insecure context or denied): still show feedback, the value is in the tooltip */
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <button
      type="button"
      className="col-swatch"
      onClick={copy}
      title={`${token.variable} · ${value} (${theme}) — click to copy`}
      aria-label={`${token.variable}, ${value} in ${theme} mode. Copy hex value`}
    >
      <span className="col-swatch__chip" style={{ width, background: value }} />
      <span className="col-swatch__name">
        <span className={copied ? "col-swatch__label is-hidden" : "col-swatch__label"}>{token.label}</span>
        {copied && <span className="col-swatch__copied" aria-hidden="true">Copied</span>}
      </span>
      <span className="col-swatch__live" role="status" aria-live="polite">
        {copied ? `Copied ${value}` : ''}
      </span>
    </button>
  )
}
