import { useCallback, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import chevronDown from '../../assets/docs/components/select/chevron-down.svg'
import { MaskIcon } from './Icon'
import { SelPopover } from './SelPopover'
import { selFieldLeading, selPresets } from './selData'
import type { SelOption, SelVariant } from './selData'
import './SelSelect.css'

interface SelSelectProps {
  label: string
  variant?: SelVariant
  /** Defaults to the variant's preset options. */
  options?: SelOption[]
  placeholder?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  disabled?: boolean
}

const check = (
  <svg className="sel-opt__check" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * Select (Figma "Select": Default, With Icon, User, Payment Method, Country Flag, Time Picker). A real combobox:
 * the trigger keeps focus while ArrowUp/Down moves through the options (aria-activedescendant), Home/End jump,
 * Enter/Space pick, Escape closes, and typing jumps to the first match.
 */
export function SelSelect({
  label,
  variant = 'default',
  options,
  placeholder = '--Select an item--',
  value,
  defaultValue,
  onChange,
  disabled = false,
}: SelSelectProps) {
  const uid = useId()
  const triggerId = `${uid}-trigger`
  const listId = `${uid}-list`
  const opts = options ?? selPresets[variant]
  const anchorRef = useRef<HTMLButtonElement>(null)
  const typed = useRef({ text: '', timer: 0 })

  const [inner, setInner] = useState(defaultValue ?? '')
  const current = value ?? inner
  const selected = opts.find((o) => o.value === current)

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const openAt = (index: number) => {
    setActive(Math.max(0, Math.min(opts.length - 1, index)))
    setOpen(true)
  }
  const close = useCallback(() => setOpen(false), [])
  const pick = (o: SelOption) => {
    setInner(o.value)
    onChange?.(o.value)
    setOpen(false)
    anchorRef.current?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const startIndex = Math.max(0, opts.findIndex((o) => o.value === current))
    // Type-ahead: jump to the first option starting with what was typed. A space belongs to the search while one is
    // in progress ("item 4"); otherwise it opens the list / picks the highlighted option as usual.
    const printable = e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey
    if (printable && (e.key !== ' ' || typed.current.text)) {
      e.preventDefault()
      window.clearTimeout(typed.current.timer)
      typed.current.text += e.key.toLowerCase()
      typed.current.timer = window.setTimeout(() => (typed.current.text = ''), 600)
      const hit = opts.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text))
      if (hit >= 0) {
        if (open) setActive(hit)
        else openAt(hit)
      }
      return
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (open) setActive((i) => Math.min(opts.length - 1, i + 1))
        else openAt(startIndex)
        return
      case 'ArrowUp':
        e.preventDefault()
        if (open) setActive((i) => Math.max(0, i - 1))
        else openAt(startIndex)
        return
      case 'Home':
        if (open) {
          e.preventDefault()
          setActive(0)
        }
        return
      case 'End':
        if (open) {
          e.preventDefault()
          setActive(opts.length - 1)
        }
        return
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (open) pick(opts[active])
        else openAt(startIndex)
        return
      case 'Escape':
        if (open) {
          e.preventDefault()
          setOpen(false)
        }
        return
      case 'Tab':
        setOpen(false)
        return
    }
  }

  const leading = selected?.leading ?? selFieldLeading(variant)

  return (
    <div className={`sel${disabled ? ' is-disabled' : ''}`}>
      <label className="sel__label" htmlFor={triggerId}>
        {label}
      </label>
      <button
        ref={anchorRef}
        id={triggerId}
        type="button"
        role="combobox"
        className={`sel__field${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${uid}-opt-${active}` : undefined}
        disabled={disabled}
        onClick={() => (open ? close() : openAt(Math.max(0, opts.findIndex((o) => o.value === current))))}
        onKeyDown={onKeyDown}
      >
        {leading}
        <span className={`sel__value${selected ? '' : ' is-placeholder'}`}>{selected ? selected.label : placeholder}</span>
        <MaskIcon src={chevronDown} size={20} className="sel__chevron" />
      </button>
      <SelPopover anchorRef={anchorRef} open={open} onClose={close} id={listId} aria-labelledby={triggerId}>
        {opts.map((o, i) => (
          <div
            key={o.value}
            id={`${uid}-opt-${i}`}
            role="option"
            aria-selected={o.value === current}
            className={`sel-opt${i === active ? ' is-active' : ''}${o.value === current ? ' is-selected' : ''}`}
            onPointerEnter={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault() /* keep focus on the trigger */}
            onClick={() => pick(o)}
          >
            {o.leading}
            <span className="sel-opt__label">{o.label}</span>
            {o.value === current && check}
          </div>
        ))}
      </SelPopover>
    </div>
  )
}
