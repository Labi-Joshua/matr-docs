import type { CSSProperties, ReactNode } from 'react'
import './ChtChart.css'

interface ChtCardProps {
  title: ReactNode
  description?: ReactNode
  /** Series key, usually a <ChtLegend>. */
  legend?: ReactNode
  /** Maximum card width in px (the card fills its container up to this width). */
  width?: number
  className?: string
  children: ReactNode
}

/** The card every chart sits in: a title, a description and a legend above the plot. */
export function ChtCard({ title, description, legend, width = 520, className = '', children }: ChtCardProps) {
  return (
    <figure className={`cht-card ${className}`.trim()} style={{ '--cht-w': `${width}px` } as CSSProperties}>
      <figcaption className="cht-card__header">
        <div className="cht-card__text">
          <p className="cht-card__title">{title}</p>
          {description && <p className="cht-card__sub">{description}</p>}
        </div>
        {legend}
      </figcaption>
      {children}
    </figure>
  )
}
