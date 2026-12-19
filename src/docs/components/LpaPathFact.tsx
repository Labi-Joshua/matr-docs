import type { ReactNode } from 'react'
import factBook from '../../assets/docs/patterns/learning-paths/fact-book.svg'
import { MaskIcon } from './Icon'
import './LpaPathFact.css'

interface LpaPathFactProps {
  label: string
  value: string
  /** Swap the icon on the tile; defaults to the open-book icon. */
  icon?: ReactNode
}

/** Key fact about a path (lessons, time, level, cost) in the path detail header: an icon tile with a label and value. */
export function LpaPathFact({ label, value, icon }: LpaPathFactProps) {
  return (
    <div className="lpa-fact">
      <span className="lpa-fact__tile">{icon ?? <MaskIcon src={factBook} size={18} />}</span>
      <span className="lpa-fact__text">
        <span className="lpa-fact__label">{label}</span>
        <span className="lpa-fact__value">{value}</span>
      </span>
    </div>
  )
}
