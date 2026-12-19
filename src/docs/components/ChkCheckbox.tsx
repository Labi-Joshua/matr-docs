import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ChkCheckIcon, ChkDashIcon } from './ChkIcons'
import './ChkCheckbox.css'

export type ChkSize = 16 | 20 | 24

export interface ChkCheckboxProps {
  /** Label text. Omit (or set `checkboxOnly`) to render the box alone. */
  label?: ReactNode
  /** Secondary line under the label. */
  subLabel?: ReactNode
  /** Controlled value. Leave undefined to let the checkbox manage its own state. */
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  disabled?: boolean
  /** Box size in px (Figma: 16, 20, 24). */
  size?: ChkSize
  /** Render the box without any text. */
  checkboxOnly?: boolean
  /** Label weight: Figma uses Medium for the single checkbox and Regular inside groups. */
  weight?: 'medium' | 'regular'
  name?: string
  value?: string
  /** Accessible name when there is no visible label. */
  ariaLabel?: string
  onChange?: (checked: boolean) => void
}

/**
 * Matr Studio checkbox. A native `<input type="checkbox">` sits (visually hidden) under the drawn box, so keyboard,
 * form and screen-reader behaviour comes for free; colours come only from theme tokens.
 */
export function ChkCheckbox({
  label,
  subLabel,
  checked,
  defaultChecked = false,
  indeterminate = false,
  disabled = false,
  size = 20,
  checkboxOnly = false,
  weight = 'medium',
  name,
  value,
  ariaLabel,
  onChange,
}: ChkCheckboxProps) {
  const [inner, setInner] = useState(defaultChecked)
  const isChecked = checked ?? inner
  const input = useRef<HTMLInputElement>(null)

  // `indeterminate` is a DOM property (no HTML attribute), so it has to be set imperatively.
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate
  }, [indeterminate, isChecked])

  const showText = !checkboxOnly && (label != null || subLabel != null)
  const style = { '--chk-size': `${size}px` } as CSSProperties

  return (
    <label className={`chk chk--${weight}${disabled ? ' is-disabled' : ''}`} style={style}>
      <input
        ref={input}
        className="chk__input"
        type="checkbox"
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        aria-label={showText ? undefined : ariaLabel}
        onChange={(e) => {
          setInner(e.target.checked)
          onChange?.(e.target.checked)
        }}
      />
      <span className="chk__box" aria-hidden="true">
        <ChkCheckIcon size={size - 4} className="chk__check" />
        <ChkDashIcon size={size - 4} className="chk__dash" />
      </span>
      {showText && (
        <span className="chk__text">
          {label != null && <span className="chk__label">{label}</span>}
          {subLabel != null && <span className="chk__sub">{subLabel}</span>}
        </span>
      )}
    </label>
  )
}
