import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import globe from '../../assets/docs/components/switch/globe.svg'
import { MaskIcon } from './Icon'
import './SwtSwitchCard.css'

interface SwtSwitchCardProps {
  label?: string
  subLabel?: string
  /** Small green badge after the label, e.g. "New" */
  badge?: string
  description?: string
  /** Lead graphic inside the 44px tile (defaults to the globe icon) */
  icon?: ReactNode
  /** Hide the tile */
  leadGraphic?: boolean
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
}

/** Figma "Switch Card": the whole card is the switch (role="switch"); toggled cards get an orange border. */
export function SwtSwitchCard({
  label = 'Label',
  subLabel = '(Sublabel)',
  badge = 'New',
  description = 'Insert the cards description here.',
  icon,
  leadGraphic = true,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
}: SwtSwitchCardProps) {
  const id = useId()
  const [inner, setInner] = useState(defaultChecked)
  const on = checked ?? inner
  const toggle = () => {
    if (disabled) return
    if (checked === undefined) setInner(!on)
    onChange?.(!on)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby={`${id}-label`}
      aria-describedby={description ? `${id}-desc` : undefined}
      disabled={disabled}
      className={`swc${on ? ' is-on' : ''}`}
      onClick={toggle}
    >
      {leadGraphic && <span className="swc__icon">{icon ?? <MaskIcon src={globe} size={20} />}</span>}
      <span className="swc__text">
        <span className="swc__head">
          <span className="swc__label" id={`${id}-label`}>{label}</span>
          {subLabel && <span className="swc__sub">{subLabel}</span>}
          {badge && <span className="swc__badge">{badge}</span>}
        </span>
        {description && <span className="swc__desc" id={`${id}-desc`}>{description}</span>}
      </span>
      <span className="swc__track" aria-hidden="true">
        <span className="swc__thumb" />
      </span>
    </button>
  )
}
