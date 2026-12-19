import { useContext, useId, useState } from 'react'
import type { ReactNode } from 'react'
import { ChkGlobeIcon } from './ChkIcons'
import { RadGroupContext } from './radContext'
import './RadCard.css'

export interface RadCardProps {
  label?: string
  /** Shown in secondary text next to the label, e.g. "(Sublabel)". */
  sublabel?: string
  /** Small green badge after the label, e.g. "New". */
  badge?: string
  description?: string
  /** The tile on the left: pass an icon / logo / avatar / flag, or false to hide it. Defaults to a globe icon. */
  leadGraphic?: ReactNode | false
  value?: string
  selected?: boolean
  defaultSelected?: boolean
  disabled?: boolean
  name?: string
  onChange?: (selected: boolean) => void
}

/**
 * Radio Card: a larger clickable tile for choosing one option. A native radio input covers the whole card, so a click
 * anywhere selects it, and radios that share a name (or sit in one RadGroup) get arrow-key navigation from the browser.
 */
export function RadCard({
  label = 'Label',
  sublabel,
  badge,
  description,
  leadGraphic,
  value,
  selected,
  defaultSelected = false,
  disabled = false,
  name,
  onChange,
}: RadCardProps) {
  const group = useContext(RadGroupContext)
  const autoName = useId()
  const [inner, setInner] = useState(defaultSelected)
  const isSelected = group ? group.value === value : selected ?? inner
  const graphic = leadGraphic === undefined ? <ChkGlobeIcon /> : leadGraphic

  return (
    <label className={`radcard${isSelected ? ' is-selected' : ''}${disabled ? ' is-disabled' : ''}`}>
      <input
        className="radcard__input"
        type="radio"
        name={group?.name ?? name ?? autoName}
        value={value}
        checked={isSelected}
        disabled={disabled}
        onChange={(e) => {
          if (group && value !== undefined) group.onChange(value)
          setInner(e.target.checked)
          onChange?.(e.target.checked)
        }}
      />
      {graphic !== false && <span className="radcard__tile">{graphic}</span>}
      <span className="radcard__text">
        <span className="radcard__head">
          <span className="radcard__label">{label}</span>
          {sublabel && <span className="radcard__sublabel">{sublabel}</span>}
          {badge && <span className="radcard__badge">{badge}</span>}
        </span>
        {description && <span className="radcard__desc">{description}</span>}
      </span>
      <span className="radcard__circle" aria-hidden="true">
        <span className="radcard__dot" />
      </span>
    </label>
  )
}
