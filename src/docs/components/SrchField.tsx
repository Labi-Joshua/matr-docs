import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import searchIcon from '../../assets/docs/components/search/search.svg'
import { MaskIcon } from './Icon'
import './SrchField.css'

interface SrchFieldProps {
  label: string
  /** "badge" adds the ⌘K shortcut badge on the right. */
  variant?: 'default' | 'badge'
  placeholder?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Text shown in the badge (variant="badge"). */
  badge?: string
}

/**
 * Search (Figma "Search": Default, With Badge). A real search input: a leading search icon, a clear button once there
 * is text (Escape also clears), and the optional shortcut badge, which gives way to the clear button while typing.
 */
export function SrchField({
  label,
  variant = 'default',
  placeholder = 'Search',
  value,
  defaultValue = '',
  onChange,
  badge = '⌘K',
}: SrchFieldProps) {
  const uid = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [inner, setInner] = useState(defaultValue)
  const text = value ?? inner
  const set = (v: string) => {
    setInner(v)
    onChange?.(v)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape' && text) {
      e.preventDefault()
      set('')
    }
  }

  return (
    <div className="srch">
      <label className="srch__label" htmlFor={`${uid}-input`}>
        {label}
      </label>
      <div className="srch__field" onClick={() => inputRef.current?.focus()}>
        <MaskIcon src={searchIcon} size={20} className="srch__icon" />
        <input
          ref={inputRef}
          id={`${uid}-input`}
          className="srch__input"
          type="search"
          role="searchbox"
          autoComplete="off"
          placeholder={placeholder}
          value={text}
          onChange={(e) => set(e.target.value)}
          onKeyDown={onKeyDown}
        />
        {text ? (
          <button
            type="button"
            className="srch__clear"
            aria-label="Clear search"
            onClick={() => {
              set('')
              inputRef.current?.focus()
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        ) : (
          variant === 'badge' && (
            <kbd className="srch__badge" aria-hidden="true">
              {badge}
            </kbd>
          )
        )}
      </div>
    </div>
  )
}
