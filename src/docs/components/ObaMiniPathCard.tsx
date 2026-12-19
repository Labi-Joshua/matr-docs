import type { ReactNode } from 'react'
import './ObaMiniPathCard.css'

export interface ObaMiniPathCardProps {
  /** The path title. */
  children: ReactNode
  /** Second line, e.g. "Beginner · 9 lessons". */
  meta: string
  /** Compact is the plain card; Featured adds a progress bar and a badge (and draws at 87%). */
  variant?: 'compact' | 'featured'
  /** Dims the card (the background card in onboarding illustrations). */
  faded?: boolean
  /** Swap the glyph in the icon tile (18px, drawn with currentColor in the primary colour). */
  icon?: ReactNode
  /** Featured only: progress 0 to 100. */
  progress?: number
  /** Featured only: badge text. */
  badge?: string
}

const PaletteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M10.5 4.875C10.5 5.08211 10.3321 5.25 10.125 5.25C9.91789 5.25 9.75 5.08211 9.75 4.875C9.75 4.66789 9.91789 4.5 10.125 4.5C10.3321 4.5 10.5 4.66789 10.5 4.875ZM13.5 7.875C13.5 8.08211 13.3321 8.25 13.125 8.25C12.9179 8.25 12.75 8.08211 12.75 7.875C12.75 7.66789 12.9179 7.5 13.125 7.5C13.3321 7.5 13.5 7.66789 13.5 7.875ZM6.75 5.625C6.75 5.83211 6.58211 6 6.375 6C6.16789 6 6 5.83211 6 5.625C6 5.41789 6.16789 5.25 6.375 5.25C6.58211 5.25 6.75 5.41789 6.75 5.625ZM5.25 9.375C5.25 9.58211 5.08211 9.75 4.875 9.75C4.66789 9.75 4.5 9.58211 4.5 9.375C4.5 9.16789 4.66789 9 4.875 9C5.08211 9 5.25 9.16789 5.25 9.375ZM9 1.5C4.875 1.5 1.5 4.875 1.5 9C1.5 13.125 4.875 16.5 9 16.5C9.6945 16.5 10.236 15.9405 10.236 15.234C10.236 14.9062 10.101 14.6077 9.90825 14.3902C9.69075 14.1735 9.57975 13.9012 9.57975 13.5465C9.57691 13.3814 9.60732 13.2175 9.66918 13.0644C9.73105 12.9114 9.82309 12.7723 9.93983 12.6556C10.0566 12.5388 10.1956 12.4468 10.3487 12.3849C10.5017 12.3231 10.6657 12.2927 10.8307 12.2955H12.3277C14.616 12.2955 16.494 10.4182 16.494 8.13C16.4737 4.509 13.0957 1.5 9 1.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** Path preview card used in onboarding illustrations. */
export function ObaMiniPathCard({ children, meta, variant = 'compact', faded = false, icon, progress = 25, badge = 'For you' }: ObaMiniPathCardProps) {
  const featured = variant === 'featured'
  return (
    <div className={`oba-mini${featured ? ' oba-mini--featured' : ''}${faded ? ' is-faded' : ''}`}>
      <span className="oba-mini__tile">{icon ?? <PaletteIcon />}</span>
      <span className="oba-mini__text">
        <span className="oba-mini__title">{children}</span>
        <span className="oba-mini__meta">{meta}</span>
        {featured && (
          <span className="oba-mini__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Progress">
            <span className="oba-mini__bar-value" style={{ width: `${progress}%` }} />
          </span>
        )}
      </span>
      {featured && (
        <span className="oba-mini__badge">
          <span className="oba-mini__dot" aria-hidden="true" />
          {badge}
        </span>
      )}
    </div>
  )
}
