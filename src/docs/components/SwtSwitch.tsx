import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import './SwtSwitch.css'

export type SwtSwitchSize = 20 | 24 | 32

interface SwtSwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  label?: ReactNode
  subLabel?: ReactNode
  /** Track height in px: 20, 24 or 32 */
  size?: SwtSwitchSize
  disabled?: boolean
  /** Hide the label and sub label (the control still needs an accessible name via aria-label) */
  switchOnly?: boolean
  'aria-label'?: string
  className?: string
}

/** Figma "Switch": a 34 × 20 track with a 14px thumb, plus an optional label and sub label. role="switch". */
export function SwtSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  subLabel,
  size = 20,
  disabled = false,
  switchOnly = false,
  'aria-label': ariaLabel,
  className = '',
}: SwtSwitchProps) {
  const id = useId()
  const [inner, setInner] = useState(defaultChecked)
  const on = checked ?? inner
  const toggle = () => {
    if (disabled) return
    if (checked === undefined) setInner(!on)
    onChange?.(!on)
  }
  const showText = !switchOnly && (label || subLabel)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && showText && label ? `${id}-label` : undefined}
      disabled={disabled}
      className={`swt swt--${size}${on ? ' is-on' : ''} ${className}`}
      onClick={toggle}
    >
      <span className="swt__track" aria-hidden="true">
        <span className="swt__thumb" />
      </span>
      {showText && (
        <span className="swt__text">
          {label && <span className="swt__label" id={`${id}-label`}>{label}</span>}
          {subLabel && <span className="swt__sub">{subLabel}</span>}
        </span>
      )}
    </button>
  )
}
