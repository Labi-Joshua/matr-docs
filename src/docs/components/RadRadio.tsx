import { useContext, useId, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { RadGroupContext } from './radContext'
import './RadRadio.css'

export type RadSize = 16 | 20 | 24

export interface RadRadioProps {
  /** Option label. Omit (or set `radioOnly`) to render the dot alone. */
  label?: ReactNode
  /** Secondary line under the label. */
  subLabel?: ReactNode
  /** Option value; required inside a RadGroup. */
  value?: string
  /** Standalone use: controlled / initial selected state. Inside a RadGroup the group owns the selection. */
  selected?: boolean
  defaultSelected?: boolean
  disabled?: boolean
  size?: RadSize
  radioOnly?: boolean
  weight?: 'medium' | 'regular'
  /** Standalone use: radios that share a name behave as one group. */
  name?: string
  ariaLabel?: string
  onChange?: (selected: boolean) => void
}

/** Matr Studio radio: a native `<input type="radio">` under a drawn circle, themed only with tokens. */
export function RadRadio({
  label,
  subLabel,
  value,
  selected,
  defaultSelected = false,
  disabled = false,
  size = 20,
  radioOnly = false,
  weight = 'medium',
  name,
  ariaLabel,
  onChange,
}: RadRadioProps) {
  const group = useContext(RadGroupContext)
  const autoName = useId()
  const [inner, setInner] = useState(defaultSelected)
  const isSelected = group ? group.value === value : selected ?? inner
  const showText = !radioOnly && (label != null || subLabel != null)
  const style = { '--rad-size': `${size}px` } as CSSProperties

  return (
    <label className={`rad rad--${weight}${disabled ? ' is-disabled' : ''}`} style={style}>
      <input
        className="rad__input"
        type="radio"
        name={group?.name ?? name ?? autoName}
        value={value}
        checked={isSelected}
        disabled={disabled}
        aria-label={showText ? undefined : ariaLabel}
        onChange={(e) => {
          if (group && value !== undefined) group.onChange(value)
          setInner(e.target.checked)
          onChange?.(e.target.checked)
        }}
      />
      <span className="rad__circle" aria-hidden="true">
        <span className="rad__dot" />
      </span>
      {showText && (
        <span className="rad__text">
          {label != null && <span className="rad__label">{label}</span>}
          {subLabel != null && <span className="rad__sub">{subLabel}</span>}
        </span>
      )}
    </label>
  )
}
