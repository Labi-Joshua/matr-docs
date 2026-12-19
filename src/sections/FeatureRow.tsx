import type { ReactNode } from 'react'
import { Button } from '../components/Button'
import './FeatureRow.css'

interface FeatureRowProps {
  title: ReactNode
  body: string
  bullets: { value: string; label: string }[]
  cta: string
  /** Where the CTA goes (docs path or external URL). */
  ctaHref?: string
  visual: ReactNode
  /** Visual column on the left, text on the right */
  reverse?: boolean
  className?: string
}

export function FeatureRow({ title, body, bullets, cta, ctaHref, visual, reverse, className = '' }: FeatureRowProps) {
  return (
    <section className={`feature ${className}`}>
      <div className={`feature__row container${reverse ? ' feature__row--reverse' : ''}`}>
        <div className="feature__text">
          <h2 className="feature__title">{title}</h2>
          <p className="feature__body">{body}</p>
          <ul className="feature__bullets">
            {bullets.map((b) => (
              <li key={`${b.value} ${b.label}`} className="feature__bullet">
                <span className="feature__bullet-value">{b.value}</span>
                <span className="feature__bullet-label">{b.label}</span>
              </li>
            ))}
          </ul>
          <Button variant="primary" className="btn--44" href={ctaHref}>{cta}</Button>
        </div>
        <div className="feature__visual-col">
          <div className="feature__visual">{visual}</div>
        </div>
      </div>
    </section>
  )
}
