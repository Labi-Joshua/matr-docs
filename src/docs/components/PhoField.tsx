import { useEffect, useId, useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { PhoFlag } from './PhoFlag'
import { findCountry, formatPhoneDigits, phoCountries } from './phoCountries'
import './PhoField.css'

export type PhoVariant = 'default' | 'with-country-code' | 'with-country-flag' | 'without-country-flag'

interface PhoFieldProps {
  /** Figma "Variant": which parts of the country picker are shown. */
  variant?: PhoVariant
  label?: string
  defaultCountry?: string
  /** Called with the full international number (e.g. +15551234567) whenever it changes. */
  onChange?: (value: string) => void
  disabled?: boolean
  invalid?: boolean
}

/**
 * Phone number field: a country picker (flag and/or dial code) joined to a number input that formats as you type.
 * default: flag + chevron, "+1" placeholder · with-country-code: the dial code is part of the typed value ·
 * with-country-flag: flag only · without-country-flag: dial code + chevron.
 */
export function PhoField({ variant = 'default', label = 'Phone Number', defaultCountry = 'us', onChange, disabled, invalid }: PhoFieldProps) {
  const uid = useId()
  const [country, setCountry] = useState(defaultCountry)
  const [digits, setDigits] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const leadRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const c = findCountry(country)
  const withCode = variant === 'with-country-code'

  // Close on outside click.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Keep the keyboard-active option in view and focused.
  useEffect(() => {
    if (open) listRef.current?.focus({ preventScroll: true })
  }, [open])
  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const shown = withCode ? `+${c.dial}${digits ? ' ' : ''}${formatPhoneDigits(digits, c.dial)}` : formatPhoneDigits(digits, c.dial)

  const emit = (d: string, dial: string) => onChange?.(d ? `+${dial}${d}` : '')

  const onInput = (e: ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '')
    if (withCode && raw.startsWith(c.dial)) raw = raw.slice(c.dial.length)
    const next = raw.slice(0, c.dial === '1' ? 10 : 12)
    setDigits(next)
    emit(next, c.dial)
  }

  const pick = (code: string) => {
    const next = findCountry(code)
    setCountry(code)
    setOpen(false)
    emit(digits, next.dial)
    leadRef.current?.focus()
  }

  const openList = () => {
    setActive(Math.max(0, phoCountries.findIndex((x) => x.code === country)))
    setOpen(true)
  }

  const onLeadKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      openList()
    }
  }

  const onListKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (i + 1) % phoCountries.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (i - 1 + phoCountries.length) % phoCountries.length)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActive(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActive(phoCountries.length - 1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pick(phoCountries[active].code)
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      if (e.key === 'Escape') e.preventDefault()
      setOpen(false)
      leadRef.current?.focus()
    } else if (e.key.length === 1) {
      const i = phoCountries.findIndex((x, n) => n > active && x.name.toLowerCase().startsWith(e.key.toLowerCase()))
      const j = i === -1 ? phoCountries.findIndex((x) => x.name.toLowerCase().startsWith(e.key.toLowerCase())) : i
      if (j !== -1) setActive(j)
    }
  }

  const showFlag = variant !== 'without-country-flag'
  const showCode = variant === 'without-country-flag'
  const showChevron = variant !== 'with-country-flag'
  const listId = `${uid}-list`

  return (
    <div className={`pho${invalid ? ' is-invalid' : ''}${disabled ? ' is-disabled' : ''}`} ref={rootRef}>
      <label className="pho__label" htmlFor={`${uid}-input`}>
        {label}
      </label>
      <div className="pho__field">
        <button
          ref={leadRef}
          type="button"
          className="pho__lead"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-label={`Country: ${c.name}, +${c.dial}`}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onLeadKey}
        >
          {showFlag && <PhoFlag code={c.code} outlined={variant === 'with-country-code'} />}
          {showCode && <span className="pho__dial">+{c.dial}</span>}
          {showChevron && (
            <svg className="pho__chevron" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        <input
          id={`${uid}-input`}
          className="pho__input"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={`+${c.dial}`}
          value={shown}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={onInput}
        />
        {open && (
          <ul
            ref={listRef}
            id={listId}
            className="pho__list"
            role="listbox"
            tabIndex={-1}
            aria-label="Country"
            aria-activedescendant={`${uid}-opt-${active}`}
            onKeyDown={onListKey}
          >
            {phoCountries.map((x, i) => (
              <li
                key={x.code}
                id={`${uid}-opt-${i}`}
                data-i={i}
                role="option"
                aria-selected={x.code === country}
                className={`pho__option${i === active ? ' is-active' : ''}${x.code === country ? ' is-selected' : ''}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(x.code)}
              >
                <PhoFlag code={x.code} />
                <span className="pho__option-name">{x.name}</span>
                <span className="pho__option-dial">+{x.dial}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
