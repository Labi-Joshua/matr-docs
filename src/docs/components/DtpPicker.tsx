import { useEffect, useId, useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import calendarIcon from '../../assets/docs/components/date-picker/calendar.svg'
import { CalCalendar } from './CalCalendar'
import type { CalRange } from './CalCalendar'
import { formatDate, maskDate, maskedFromDate, parseMaskedDate, startOfMonth } from './calDate'
import { MaskIcon } from './Icon'
import './DtpPicker.css'

export type DtpVariant = 'default' | 'manual' | 'range' | 'manual-range'

interface DtpPickerProps {
  label?: string
  variant?: DtpVariant
  /** Single-date variants */
  defaultValue?: Date | null
  /** Range variants */
  defaultRange?: CalRange
  onChange?: (value: Date | null) => void
  onRangeChange?: (range: CalRange) => void
}

const SEP = ' – '

/**
 * Figma "Date Picker": a labelled field with a calendar button. Four variants: pick a date, type a date
 * (mm / dd / yyyy), pick a range, type a range. The calendar opens in a popover (Esc / outside click closes it).
 */
export function DtpPicker({
  label = 'Date Picker',
  variant = 'default',
  defaultValue = null,
  defaultRange,
  onChange,
  onRangeChange,
}: DtpPickerProps) {
  const id = useId()
  const isRange = variant === 'range' || variant === 'manual-range'
  const isManual = variant === 'manual' || variant === 'manual-range'

  const [date, setDate] = useState<Date | null>(defaultValue)
  const [range, setRange] = useState<CalRange>(defaultRange ?? { start: null, end: null })
  const [text, setText] = useState(() => {
    if (variant === 'manual' && defaultValue) return maskedFromDate(defaultValue)
    if (variant === 'manual-range' && defaultRange?.start && defaultRange.end) return maskedFromDate(defaultRange.start) + SEP + maskedFromDate(defaultRange.end)
    return ''
  })
  const [open, setOpen] = useState(false)
  const [month, setMonth] = useState<Date>(() => startOfMonth(defaultValue ?? defaultRange?.start ?? new Date()))
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 })

  const fieldRef = useRef<HTMLDivElement>(null)
  const popRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const placeholder = isRange ? (isManual ? `mm / dd / yyyy${SEP}mm / dd / yyyy` : 'Pick a date range') : isManual ? 'mm / dd / yyyy' : 'Pick a date'
  const display = isRange
    ? range.start ? formatDate(range.start) + (range.end ? SEP + formatDate(range.end) : '') : ''
    : date ? formatDate(date) : ''

  const place = () => {
    const r = fieldRef.current?.getBoundingClientRect()
    if (r) setPos({ top: r.bottom + 8, left: r.left, width: r.width })
  }
  const openPopover = () => {
    place()
    setOpen(true)
  }
  const close = (refocus = true) => {
    setOpen(false)
    if (refocus) inputRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (!popRef.current?.contains(t) && !fieldRef.current?.contains(t)) setOpen(false)
    }
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        inputRef.current?.focus()
      }
    }
    const onMove = () => place()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onMove)
    window.addEventListener('scroll', onMove, true)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onMove)
      window.removeEventListener('scroll', onMove, true)
    }
  }, [open])

  // Move focus into the calendar when it opens.
  useEffect(() => {
    if (!open) return
    const raf = requestAnimationFrame(() => popRef.current?.querySelector<HTMLButtonElement>('.cal__day[tabindex="0"]')?.focus())
    return () => cancelAnimationFrame(raf)
  }, [open])

  const pickDate = (d: Date) => {
    setDate(d)
    setText(maskedFromDate(d))
    onChange?.(d)
    close()
  }
  const pickRange = (r: CalRange) => {
    setRange(r)
    if (r.start && r.end) setText(maskedFromDate(r.start) + SEP + maskedFromDate(r.end))
    onRangeChange?.(r)
    if (r.start && r.end) close()
  }

  const onType = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isRange) {
      const masked = maskDate(e.target.value)
      setText(masked)
      const d = parseMaskedDate(masked)
      setDate(d)
      onChange?.(d)
      if (d) setMonth(startOfMonth(d))
    } else {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 16)
      const a = maskDate(digits.slice(0, 8))
      const b = digits.length > 8 ? maskDate(digits.slice(8)) : ''
      const masked = digits.length > 8 ? a + SEP + b : digits.length === 8 ? a + SEP : a
      setText(masked)
      const [first, second] = masked.split(SEP)
      const start = first ? parseMaskedDate(first) : null
      const end = second ? parseMaskedDate(second) : null
      const next = { start, end: start && end && end >= start ? end : null }
      setRange(next)
      onRangeChange?.(next)
      if (start) setMonth(startOfMonth(start))
    }
  }
  const onFieldKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' && !open) {
      e.preventDefault()
      openPopover()
    }
  }

  const calendar = (
    <div
      ref={popRef}
      className="dtp__pop"
      role="dialog"
      aria-label="Choose date"
      style={{ top: pos.top, left: pos.left, minWidth: pos.width }}
    >
      {isRange ? (
        <CalCalendar
          variant={window.innerWidth >= 720 ? 'double' : 'single'}
          mode="range"
          range={range}
          onRangeChange={pickRange}
          month={month}
          onMonthChange={setMonth}
          aria-label="Choose a date range"
        />
      ) : (
        <CalCalendar mode="single" value={date} onChange={pickDate} month={month} onMonthChange={setMonth} aria-label="Choose a date" />
      )}
    </div>
  )

  return (
    <div className="dtp">
      <label className="dtp__label" htmlFor={id}>{label}</label>
      <div className={`dtp__field${open ? ' is-open' : ''}`} ref={fieldRef}>
        {isManual ? (
          <input
            id={id}
            ref={inputRef}
            className="dtp__input"
            inputMode="numeric"
            autoComplete="off"
            placeholder={placeholder}
            value={text}
            onChange={onType}
            onKeyDown={onFieldKey}
            aria-haspopup="dialog"
            aria-expanded={open}
          />
        ) : (
          <input
            id={id}
            ref={inputRef}
            className="dtp__input dtp__input--button"
            readOnly
            placeholder={placeholder}
            value={display}
            onClick={() => (open ? close(false) : openPopover())}
            onKeyDown={(e) => {
              onFieldKey(e)
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openPopover()
              }
            }}
            aria-haspopup="dialog"
            aria-expanded={open}
          />
        )}
        <button
          type="button"
          className="dtp__icon"
          aria-label={open ? 'Close calendar' : 'Open calendar'}
          onClick={() => (open ? close(false) : openPopover())}
        >
          <MaskIcon src={calendarIcon} size={20} />
        </button>
      </div>
      {open && createPortal(calendar, document.body)}
    </div>
  )
}
