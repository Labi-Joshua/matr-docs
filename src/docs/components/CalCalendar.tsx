import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  CAL_MONTHS,
  CAL_WEEKDAYS,
  CAL_WEEKDAYS_LONG,
  addDays,
  addMonths,
  dayKey,
  formatDateLong,
  monthGrid,
  sameDay,
  sameMonth,
  startOfDay,
  startOfMonth,
} from './calDate'
import './CalCalendar.css'

export type CalVariant = 'single' | 'double' | 'quick'
export interface CalRange {
  start: Date | null
  end: Date | null
}

interface CalCalendarProps {
  /** single month, two months side by side, or month + year selects in the header */
  variant?: CalVariant
  /** pick one date or a start/end range */
  mode?: 'single' | 'range'
  /** visible month (controlled) / initial visible month (uncontrolled) */
  month?: Date
  defaultMonth?: Date
  onMonthChange?: (month: Date) => void
  /** single mode: selected date (controlled when provided) */
  value?: Date | null
  defaultValue?: Date | null
  onChange?: (date: Date) => void
  /** range mode: selected range (controlled when provided) */
  range?: CalRange
  defaultRange?: CalRange
  onRangeChange?: (range: CalRange) => void
  /** day that gets the "today" emphasis */
  today?: Date
  minDate?: Date
  maxDate?: Date
  isDateDisabled?: (date: Date) => boolean
  className?: string
  'aria-label'?: string
}

const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3.5 5.5 8l4.5 4.5" />
  </svg>
)
const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)
const ChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 6 8 10.5 12.5 6" />
  </svg>
)

/**
 * Figma "Calendar": a month grid with previous/next buttons, a double-month layout and a quick month + year select.
 * Live and keyboard accessible (arrow keys move by day/week, Home/End jump to the week edges, PageUp/PageDown change
 * month, Shift+PageUp/PageDown change year). Single dates or a start/end range.
 */
export function CalCalendar({
  variant = 'single',
  mode = 'single',
  month,
  defaultMonth,
  onMonthChange,
  value,
  defaultValue,
  onChange,
  range,
  defaultRange,
  onRangeChange,
  today,
  minDate,
  maxDate,
  isDateDisabled,
  className = '',
  'aria-label': ariaLabel = 'Calendar',
}: CalCalendarProps) {
  const uid = useId()
  // Fixed for the lifetime of the component (not recomputed on every render)
  const [fallbackToday] = useState(() => new Date())
  const todayDate = today ?? fallbackToday
  const rootRef = useRef<HTMLDivElement>(null)
  const wantsFocus = useRef(false)

  const [innerMonth, setInnerMonth] = useState(() =>
    startOfMonth(month ?? defaultMonth ?? value ?? defaultValue ?? range?.start ?? defaultRange?.start ?? new Date()),
  )
  const viewMonth = month ? startOfMonth(month) : innerMonth
  const setView = (m: Date) => {
    const next = startOfMonth(m)
    if (!month) setInnerMonth(next)
    onMonthChange?.(next)
  }

  const [innerValue, setInnerValue] = useState<Date | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : innerValue
  const [innerRange, setInnerRange] = useState<CalRange>(defaultRange ?? { start: null, end: null })
  const activeRange = range ?? innerRange

  const months = variant === 'double' ? [viewMonth, addMonths(viewMonth, 1)] : [viewMonth]
  const [focusDate, setFocusDate] = useState<Date>(() => selected ?? activeRange.start ?? viewMonth)

  const disabled = (d: Date) =>
    (!!minDate && startOfDay(d) < startOfDay(minDate)) ||
    (!!maxDate && startOfDay(d) > startOfDay(maxDate)) ||
    !!isDateDisabled?.(d)

  // The one day that is reachable with Tab (roving tabindex): the focused day if it is on screen, else the 1st.
  const visible = (d: Date) => months.some((m) => sameMonth(m, d))
  const tabTarget = visible(focusDate) ? focusDate : months[0]

  useEffect(() => {
    if (!wantsFocus.current) return
    wantsFocus.current = false
    rootRef.current?.querySelector<HTMLButtonElement>(`[data-date="${dayKey(focusDate)}"]`)?.focus()
  })

  const pick = (d: Date) => {
    if (disabled(d)) return
    setFocusDate(d)
    if (mode === 'single') {
      if (value === undefined) setInnerValue(d)
      onChange?.(d)
    } else {
      const { start, end } = activeRange
      let next: CalRange
      if (!start || end) next = { start: d, end: null }
      else if (d < start) next = { start: d, end: null }
      else next = { start, end: d }
      if (!range) setInnerRange(next)
      onRangeChange?.(next)
    }
    if (!months.some((m) => sameMonth(m, d))) setView(d)
  }

  const onKeyDown = (e: KeyboardEvent, date: Date) => {
    let next: Date | null = null
    switch (e.key) {
      case 'ArrowLeft': next = addDays(date, -1); break
      case 'ArrowRight': next = addDays(date, 1); break
      case 'ArrowUp': next = addDays(date, -7); break
      case 'ArrowDown': next = addDays(date, 7); break
      case 'Home': next = addDays(date, -date.getDay()); break
      case 'End': next = addDays(date, 6 - date.getDay()); break
      case 'PageUp': next = addMonths(date, e.shiftKey ? -12 : -1); break
      case 'PageDown': next = addMonths(date, e.shiftKey ? 12 : 1); break
      default: return
    }
    e.preventDefault()
    setFocusDate(next)
    wantsFocus.current = true
    const first = months[0]
    const last = months[months.length - 1]
    if (next < startOfMonth(first)) setView(next)
    else if (next >= startOfMonth(addMonths(last, 1))) setView(variant === 'double' ? addMonths(next, -1) : next)
  }

  const inRange = (d: Date) =>
    mode === 'range' && !!activeRange.start && !!activeRange.end && d > activeRange.start && d < activeRange.end

  const monthTitle = (m: Date) => `${CAL_MONTHS[m.getMonth()].slice(0, 3)} ${m.getFullYear()}`
  const years = Array.from({ length: 61 }, (_, i) => viewMonth.getFullYear() - 30 + i)

  return (
    <div ref={rootRef} className={`cal cal--${variant} ${className}`} role="group" aria-label={ariaLabel}>
      {months.map((m, index) => {
        const titleId = `${uid}-title-${index}`
        const isFirst = index === 0
        const isLast = index === months.length - 1
        return (
          <div className="cal__month" key={dayKey(m)}>
            {variant === 'quick' ? (
              <div className="cal__selects">
                <label className="cal__select cal__select--month">
                  <span className="cal__sr">Month</span>
                  <select value={m.getMonth()} onChange={(e) => setView(new Date(m.getFullYear(), Number(e.target.value), 1))}>
                    {CAL_MONTHS.map((name, i) => (
                      <option key={name} value={i}>{name}</option>
                    ))}
                  </select>
                  <span className="cal__select-icon"><ChevronDown /></span>
                </label>
                <label className="cal__select cal__select--year">
                  <span className="cal__sr">Year</span>
                  <select value={m.getFullYear()} onChange={(e) => setView(new Date(Number(e.target.value), m.getMonth(), 1))}>
                    {years.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                  <span className="cal__select-icon"><ChevronDown /></span>
                </label>
              </div>
            ) : (
              <div className="cal__header">
                {isFirst ? (
                  <button type="button" className="cal__nav" aria-label="Previous month" onClick={() => setView(addMonths(viewMonth, -1))}>
                    <ChevronLeft />
                  </button>
                ) : (
                  <span className="cal__nav-spacer" />
                )}
                <span className="cal__title" id={titleId} aria-live={isFirst ? 'polite' : undefined}>{monthTitle(m)}</span>
                {isLast ? (
                  <button type="button" className="cal__nav" aria-label="Next month" onClick={() => setView(addMonths(viewMonth, 1))}>
                    <ChevronRight />
                  </button>
                ) : (
                  <span className="cal__nav-spacer" />
                )}
              </div>
            )}

            <div className="cal__grid" role="grid" aria-labelledby={variant === 'quick' ? undefined : titleId} aria-label={variant === 'quick' ? monthTitle(m) : undefined}>
              <div className="cal__row cal__row--head" role="row">
                {CAL_WEEKDAYS.map((w, i) => (
                  <span className="cal__weekday" role="columnheader" aria-label={CAL_WEEKDAYS_LONG[i]} key={w}>{w}</span>
                ))}
              </div>
              {monthGrid(m).map((week) => (
                <div className="cal__row" role="row" key={dayKey(week[0])}>
                  {week.map((d) => {
                    const outside = !sameMonth(d, m)
                    const isSel = mode === 'single' ? sameDay(d, selected) : sameDay(d, activeRange.start) || sameDay(d, activeRange.end)
                    const cls = [
                      'cal__day',
                      outside && 'is-outside',
                      isSel && 'is-selected',
                      inRange(d) && 'is-in-range',
                      sameDay(d, todayDate) && 'is-today',
                    ].filter(Boolean).join(' ')
                    return (
                      <span className="cal__cell" role="gridcell" aria-selected={isSel || undefined} key={dayKey(d)}>
                        <button
                          type="button"
                          className={cls}
                          data-date={dayKey(d)}
                          tabIndex={sameDay(d, tabTarget) && !outside ? 0 : -1}
                          disabled={disabled(d)}
                          aria-label={formatDateLong(d)}
                          aria-pressed={isSel}
                          onClick={() => pick(d)}
                          onKeyDown={(e) => onKeyDown(e, d)}
                        >
                          {d.getDate()}
                        </button>
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
