import { useId, useRef, useState } from 'react'
import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from 'react'
import './OtpBoxes.css'

interface OtpBoxesProps {
  length?: number
  /** Figma "Label Text" / "Label". */
  labelText?: string
  label?: boolean
  requiredIndicator?: boolean
  /** Figma "Placeholder": a ghost digit in empty boxes (drawn fully transparent in the design). */
  placeholder?: boolean
  hint?: boolean
  hintText?: string
  infoIconLabel?: boolean
  infoIconHint?: boolean
  subLabel?: boolean
  subLabelText?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  /** Draw the next empty box in its focused style even before it is focused (for static examples). */
  showActive?: boolean
  invalid?: boolean
  disabled?: boolean
}

function InfoIcon() {
  return (
    <svg className="otp__info" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 7.2v3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="5.2" r="0.8" fill="currentColor" />
    </svg>
  )
}

/**
 * One-time code field: one box per digit. Typing advances, Backspace steps back, arrow keys / Home / End move,
 * pasting (or an SMS autofill) spreads the digits across the boxes.
 */
export function OtpBoxes({
  length = 6,
  labelText = 'Verification Code',
  label = true,
  requiredIndicator = false,
  placeholder = true,
  hint = false,
  hintText = 'Hint placeholder to help users with their code',
  infoIconLabel = false,
  infoIconHint = true,
  subLabel = false,
  subLabelText = 'Sublabel',
  defaultValue = '',
  onChange,
  onComplete,
  showActive = false,
  invalid = false,
  disabled = false,
}: OtpBoxesProps) {
  const uid = useId()
  const [value, setValue] = useState(defaultValue.replace(/\D/g, '').slice(0, length))
  const [focused, setFocused] = useState<number | null>(null)
  const refs = useRef<Array<HTMLInputElement | null>>([])

  const commit = (next: string) => {
    setValue(next)
    onChange?.(next)
    if (next.length === length) onComplete?.(next)
  }

  const focusBox = (i: number) => {
    const n = Math.max(0, Math.min(length - 1, i))
    refs.current[n]?.focus()
    refs.current[n]?.select()
  }

  /** Put `digits` into the boxes starting at `from` and move focus after the last one filled. */
  const spread = (from: number, digits: string) => {
    const chars = value.split('')
    while (chars.length < from) chars.push('')
    digits.split('').forEach((d, k) => {
      if (from + k < length) chars[from + k] = d
    })
    const next = chars.join('').slice(0, length)
    commit(next)
    focusBox(Math.min(from + digits.length, length - 1))
  }

  const onInput = (i: number, e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '')
    if (!digits) {
      const chars = value.split('')
      chars[i] = ''
      commit(chars.join('').replace(/\s+$/, ''))
      return
    }
    // A single digit replaces this box; several (autofill) spread forwards.
    spread(i, digits.length > 1 ? digits : digits.slice(-1))
  }

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[i]) {
      e.preventDefault()
      if (i > 0) {
        const chars = value.split('')
        chars[i - 1] = ''
        commit(chars.join('').replace(/\s+$/, ''))
        focusBox(i - 1)
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      focusBox(i - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      focusBox(i + 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      focusBox(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      focusBox(length - 1)
    }
  }

  const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    const digits = e.clipboardData.getData('text').replace(/\D/g, '')
    if (!digits) return
    e.preventDefault()
    spread(digits.length >= length ? 0 : i, digits.slice(0, length))
  }

  const nextEmpty = Math.min(value.length, length - 1)
  const labelId = `${uid}-label`
  const hintId = `${uid}-hint`

  return (
    <div className={`otp${invalid ? ' is-invalid' : ''}${disabled ? ' is-disabled' : ''}`}>
      {label && (
        <div className="otp__head">
          <span className="otp__label" id={labelId}>
            {labelText}
            {requiredIndicator && <span className="otp__required" aria-hidden="true"> *</span>}
          </span>
          {infoIconLabel && <InfoIcon />}
          {subLabel && <span className="otp__sub">{subLabelText}</span>}
        </div>
      )}
      <div className="otp__boxes" role="group" aria-labelledby={label ? labelId : undefined} aria-describedby={hint ? hintId : undefined}>
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className={`otp__box${showActive && focused === null && i === nextEmpty ? ' is-active' : ''}${value[i] ? ' is-filled' : ''}`}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${i + 1} of ${length}`}
            aria-invalid={invalid || undefined}
            placeholder={placeholder ? '0' : undefined}
            value={value[i] ?? ''}
            disabled={disabled}
            onChange={(e) => onInput(i, e)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onPaste={(e) => onPaste(i, e)}
            onFocus={(e) => {
              setFocused(i)
              e.target.select()
            }}
            onBlur={() => setFocused(null)}
          />
        ))}
      </div>
      {hint && (
        <p className="otp__hint" id={hintId}>
          {infoIconHint && <InfoIcon />}
          <span>{hintText}</span>
        </p>
      )}
    </div>
  )
}
