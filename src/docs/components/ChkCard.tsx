import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChkCheckIcon, ChkGlobeIcon } from './ChkIcons'
import './ChkCard.css'

export interface ChkCardProps {
  label?: string
  /** Shown in secondary text next to the label, e.g. "(Sublabel)". */
  sublabel?: string
  /** Small green badge after the label, e.g. "New". */
  badge?: string
  description?: string
  /** The tile on the left: pass an icon / logo / avatar, or false to hide the tile. Defaults to a globe icon. */
  leadGraphic?: ReactNode | false
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  name?: string
  value?: string
  onChange?: (checked: boolean) => void
}

/**
 * Checkbox Card: a touch-friendly tile that holds a checkbox. The whole card is one `<label>` around a native checkbox
 * input, so clicking anywhere toggles it and the card gets a visible focus ring from the hidden input.
 */
export function ChkCard({
  label = 'Label',
  sublabel,
  badge,
  description,
  leadGraphic,
  checked,
  defaultChecked = false,
  disabled = false,
  name,
  value,
  onChange,
}: ChkCardProps) {
  const [inner, setInner] = useState(defaultChecked)
  const isChecked = checked ?? inner
  const graphic = leadGraphic === undefined ? <ChkGlobeIcon /> : leadGraphic

  return (
    <label className={`chkcard${isChecked ? ' is-checked' : ''}${disabled ? ' is-disabled' : ''}`}>
      <input
        className="chkcard__input"
        type="checkbox"
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        onChange={(e) => {
          setInner(e.target.checked)
          onChange?.(e.target.checked)
        }}
      />
      {graphic !== false && <span className="chkcard__tile">{graphic}</span>}
      <span className="chkcard__text">
        <span className="chkcard__head">
          <span className="chkcard__label">{label}</span>
          {sublabel && <span className="chkcard__sublabel">{sublabel}</span>}
          {badge && <span className="chkcard__badge">{badge}</span>}
        </span>
        {description && <span className="chkcard__desc">{description}</span>}
      </span>
      <span className="chkcard__box" aria-hidden="true">
        <ChkCheckIcon size={16} className="chkcard__check" />
      </span>
    </label>
  )
}
