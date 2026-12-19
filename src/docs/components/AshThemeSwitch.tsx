import { useState } from 'react'
import type { AshThemeValue } from './ashTheme'
import './AshThemeSwitch.css'

const OPTIONS: { value: AshThemeValue; label: string }[] = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
]

interface AshThemeSwitchProps {
  /** Controlled value. Leave out to let the switch keep its own state. */
  value?: AshThemeValue
  defaultValue?: AshThemeValue
  onChange?: (value: AshThemeValue) => void
}

/** Dark / Light / System segmented switch (Figma "Theme Switch"), a radio group with arrow-key navigation. */
export function AshThemeSwitch({ value, defaultValue = 'dark', onChange }: AshThemeSwitchProps) {
  const [inner, setInner] = useState<AshThemeValue>(defaultValue)
  const current = value ?? inner
  const pick = (v: AshThemeValue) => {
    setInner(v)
    onChange?.(v)
  }
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = OPTIONS[(i + step + OPTIONS.length) % OPTIONS.length].value
    pick(next)
    ;(e.currentTarget.parentElement?.querySelector(`[data-v="${next}"]`) as HTMLElement | null)?.focus()
  }
  return (
    <div className="ash ash-theme" role="radiogroup" aria-label="Theme">
      {OPTIONS.map((o, i) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          data-v={o.value}
          aria-checked={current === o.value}
          tabIndex={current === o.value ? 0 : -1}
          className={`ash-theme__seg${current === o.value ? ' is-on' : ''}`}
          onClick={() => pick(o.value)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
