import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'
import './TxaTextArea.css'

interface TxaTextAreaProps {
  /** Figma "Label Text" / "Label". */
  labelText?: string
  label?: boolean
  placeholder?: boolean
  placeholderText?: string
  hint?: boolean
  hintText?: string
  infoIconHint?: boolean
  /** Figma "Resizable Indicator": shows the drag handle and allows vertical resizing. */
  resizableIndicator?: boolean
  characterCount?: boolean
  maxLength?: number
  requiredIndicator?: boolean
  subLabel?: boolean
  subLabelText?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Draw the focused style without focus (for static examples). */
  showFocus?: boolean
  invalid?: boolean
  disabled?: boolean
  /** Visible height of the box in px (Figma example: 118). */
  height?: number
}

function InfoIcon() {
  return (
    <svg className="txa__info" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 7.2v3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="5.2" r="0.8" fill="currentColor" />
    </svg>
  )
}

/** Multi-line field with optional hint, character count, sub label and required indicator. */
export function TxaTextArea({
  labelText = 'Description',
  label = true,
  placeholder = true,
  placeholderText = 'Placeholder text...',
  hint = false,
  hintText = 'Hint placeholder to help users with their input',
  infoIconHint = true,
  resizableIndicator = true,
  characterCount = false,
  maxLength = 200,
  requiredIndicator = false,
  subLabel = false,
  subLabelText = 'Sublabel',
  defaultValue = '',
  onChange,
  showFocus = false,
  invalid = false,
  disabled = false,
  height = 118,
}: TxaTextAreaProps) {
  const uid = useId()
  const [value, setValue] = useState(defaultValue)

  const onInput = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value)
    onChange?.(e.target.value)
  }

  const describedBy = [hint ? `${uid}-hint` : '', characterCount ? `${uid}-count` : ''].filter(Boolean).join(' ') || undefined

  return (
    <div className={`txa${invalid ? ' is-invalid' : ''}${disabled ? ' is-disabled' : ''}`}>
      {label && (
        <div className="txa__head">
          <label className="txa__label" htmlFor={`${uid}-input`}>
            {labelText}
            {requiredIndicator && <span className="txa__required" aria-hidden="true"> *</span>}
          </label>
          {subLabel && <span className="txa__sub">{subLabelText}</span>}
        </div>
      )}
      <textarea
        id={`${uid}-input`}
        className={`txa__input${showFocus ? ' is-focus' : ''}${resizableIndicator ? '' : ' is-fixed'}`}
        style={{ height }}
        placeholder={placeholder ? placeholderText : undefined}
        value={value}
        maxLength={characterCount ? maxLength : undefined}
        disabled={disabled}
        required={requiredIndicator || undefined}
        aria-required={requiredIndicator || undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={onInput}
      />
      {(hint || characterCount) && (
        <div className="txa__foot">
          {hint ? (
            <p className="txa__hint" id={`${uid}-hint`}>
              {infoIconHint && <InfoIcon />}
              <span>{hintText}</span>
            </p>
          ) : (
            <span />
          )}
          {characterCount && (
            <span className="txa__count" id={`${uid}-count`} aria-live="polite">
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
