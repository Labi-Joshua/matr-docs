import { useState } from 'react'
import starFilled from '../../assets/docs/patterns/learning-paths/star-filled.svg'
import starOutline from '../../assets/docs/patterns/learning-paths/star-outline.svg'
import { MaskIcon } from './Icon'
import './LpaStarButton.css'

interface LpaStarButtonProps {
  /** Controlled state; leave out and use `defaultStarred` to let the button manage itself. */
  starred?: boolean
  defaultStarred?: boolean
  onStarredChange?: (starred: boolean) => void
  /** Accessible name, e.g. the path title: "Save UI/UX Design Foundations". */
  label?: string
  className?: string
}

/** Star a path to save it to Your paths. Sits on Path Card covers and the path detail header. */
export function LpaStarButton({ starred, defaultStarred = false, onStarredChange, label = 'Save path', className = '' }: LpaStarButtonProps) {
  const [inner, setInner] = useState(defaultStarred)
  const on = starred ?? inner
  const toggle = () => {
    const next = !on
    if (starred === undefined) setInner(next)
    onStarredChange?.(next)
  }
  return (
    <button type="button" className={`lpa-star${on ? ' is-on' : ''} ${className}`} aria-pressed={on} aria-label={label} onClick={toggle}>
      <MaskIcon src={on ? starFilled : starOutline} size={18} />
    </button>
  )
}
