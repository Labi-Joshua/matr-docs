import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'
import './OtpFormField.css'

interface OtpFormFieldProps {
  label?: string
  onComplete?: (code: string) => void
  invalid?: boolean
  disabled?: boolean
}

/** Format up to six digits as "123 - 456". */
const format = (digits: string) => (digits.length > 3 ? `${digits.slice(0, 3)} - ${digits.slice(3)}` : digits)

/**
 * One-time code form: a single numeric field that groups the code as "000 - 000". Uses autocomplete="one-time-code"
 * so phones can offer the SMS code, and accepts a pasted code with or without separators.
 */
export function OtpFormField({ label = 'Verification Code', onComplete, invalid, disabled }: OtpFormFieldProps) {
  const uid = useId()
  const [digits, setDigits] = useState('')

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value.replace(/\D/g, '').slice(0, 6)
    setDigits(next)
    if (next.length === 6) onComplete?.(next)
  }

  return (
    <div className={`otpf${invalid ? ' is-invalid' : ''}${disabled ? ' is-disabled' : ''}`}>
      <label className="otpf__label" htmlFor={`${uid}-input`}>
        {label}
      </label>
      <input
        id={`${uid}-input`}
        className="otpf__input"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        placeholder="000 - 000"
        maxLength={9}
        value={format(digits)}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onChange={onChange}
      />
    </div>
  )
}
