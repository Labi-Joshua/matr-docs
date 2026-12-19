import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import './SldSlider.css'

interface SldSliderProps {
  label?: string
  /** Show the label above the track (Figma "Label") */
  showLabel?: boolean
  subLabel?: string
  /** Two thumbs (a range) instead of one */
  range?: boolean
  min?: number
  max?: number
  step?: number
  /** Single value, or [low, high] when `range` */
  defaultValue?: number | [number, number]
  onChange?: (value: number | [number, number]) => void
  disabled?: boolean
  /** Minus / plus buttons at the ends of the track */
  buttons?: boolean
  /** Leading and trailing icons at the ends of the track */
  icons?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  className?: string
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

const MinusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M3.5 8h9" />
  </svg>
)
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M3.5 8h9M8 3.5v9" />
  </svg>
)
const VolumeLow = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 4.5 5.5 7.5H3v5h2.5L9 15.5v-11Z" />
    <path d="M12.5 8a3 3 0 0 1 0 4" />
  </svg>
)
const VolumeHigh = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 4.5 5.5 7.5H3v5h2.5L9 15.5v-11Z" />
    <path d="M12.5 7.5a3.5 3.5 0 0 1 0 5M14.8 5.5a6.5 6.5 0 0 1 0 9" />
  </svg>
)

/**
 * Figma "Slider": an 8px track with an orange fill and 16px handles. One value or a range, pointer and keyboard
 * control (arrows ±step, PageUp/PageDown ±10 steps, Home/End), optional end buttons / icons and sub label.
 */
export function SldSlider({
  label = 'Label',
  showLabel = true,
  subLabel,
  range = false,
  min = 0,
  max = 100,
  step = 1,
  defaultValue,
  onChange,
  disabled = false,
  buttons = false,
  icons = false,
  leadingIcon,
  trailingIcon,
  className = '',
}: SldSliderProps) {
  const id = useId()
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef<0 | 1 | null>(null)
  const initial: [number, number] = range
    ? Array.isArray(defaultValue) ? defaultValue : [25, 50]
    : [min, typeof defaultValue === 'number' ? defaultValue : 10]
  const [vals, setVals] = useState<[number, number]>(initial)
  const [lo, hi] = vals
  const pct = (v: number) => ((v - min) / (max - min)) * 100

  const emit = (next: [number, number]) => {
    setVals(next)
    onChange?.(range ? next : next[1])
  }
  /** Move thumb `which` (0 = low, 1 = high; the single-value slider only has the high one) to `v`. */
  const move = (which: 0 | 1, v: number) => {
    const snapped = clamp(Math.round((v - min) / step) * step + min, min, max)
    if (!range) emit([min, snapped])
    else if (which === 0) emit([Math.min(snapped, hi), hi])
    else emit([lo, Math.max(snapped, lo)])
  }
  const valueAt = (clientX: number) => {
    const r = trackRef.current!.getBoundingClientRect()
    return min + clamp((clientX - r.left) / r.width, 0, 1) * (max - min)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    const v = valueAt(e.clientX)
    const which: 0 | 1 = range && Math.abs(v - lo) <= Math.abs(v - hi) && !(lo === hi && v > hi) ? 0 : 1
    dragging.current = which
    e.currentTarget.setPointerCapture(e.pointerId)
    move(which, v)
    trackRef.current?.querySelector<HTMLElement>(`[data-thumb="${which}"]`)?.focus()
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current !== null) move(dragging.current, valueAt(e.clientX))
  }
  const endDrag = () => {
    dragging.current = null
  }

  const onKeyDown = (e: KeyboardEvent, which: 0 | 1) => {
    if (disabled) return
    const cur = which === 0 ? lo : hi
    let next: number | null = null
    switch (e.key) {
      case 'ArrowRight': case 'ArrowUp': next = cur + step; break
      case 'ArrowLeft': case 'ArrowDown': next = cur - step; break
      case 'PageUp': next = cur + step * 10; break
      case 'PageDown': next = cur - step * 10; break
      case 'Home': next = min; break
      case 'End': next = max; break
      default: return
    }
    e.preventDefault()
    move(which, next)
  }

  const fillLeft = range ? pct(lo) : 0
  const fillRight = 100 - pct(hi)
  const thumb = (which: 0 | 1, value: number) => (
    <button
      type="button"
      role="slider"
      data-thumb={which}
      className="sld__thumb"
      style={{ left: `${pct(value)}%` }}
      aria-label={range ? `${label} ${which === 0 ? 'minimum' : 'maximum'}` : label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-orientation="horizontal"
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onKeyDown={(e) => onKeyDown(e, which)}
    />
  )

  return (
    <div className={`sld${disabled ? ' is-disabled' : ''} ${className}`}>
      {showLabel && <div className="sld__label" id={`${id}-label`}>{label}</div>}
      <div className="sld__row">
        {buttons && (
          <button type="button" className="sld__btn" aria-label="Decrease" disabled={disabled} onClick={() => move(1, hi - step)}>
            <MinusIcon />
          </button>
        )}
        {icons && <span className="sld__icon">{leadingIcon ?? <VolumeLow />}</span>}
        <div
          className="sld__track"
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="sld__fill" style={{ left: `${fillLeft}%`, right: `${fillRight}%` }} />
          {range && thumb(0, lo)}
          {thumb(1, hi)}
        </div>
        {icons && <span className="sld__icon">{trailingIcon ?? <VolumeHigh />}</span>}
        {buttons && (
          <button type="button" className="sld__btn" aria-label="Increase" disabled={disabled} onClick={() => move(1, hi + step)}>
            <PlusIcon />
          </button>
        )}
      </div>
      {subLabel && <div className="sld__sub">{subLabel}</div>}
    </div>
  )
}
