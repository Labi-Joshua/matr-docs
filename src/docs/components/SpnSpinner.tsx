import './SpnSpinner.css'

export type SpinnerVariant = 'default' | 'simple' | 'spinner' | 'wave'

interface SpinnerProps {
  variant?: SpinnerVariant
  /** Pixel size of the square spinner (Figma: 24). */
  size?: number
  /** Accessible name announced to screen readers. */
  label?: string
  className?: string
}

/**
 * Spinner (Figma "Spinner", 24px): Default arc, Simple ring, Spinner (spokes) and Wave (three dots).
 * Drawn with currentColor, so it follows the text colour and works in light and dark. With reduced motion the
 * rotation/wave stops and a static shape is shown; the "Loading…" status text stays available to screen readers.
 */
export function Spinner({ variant = 'simple', size = 24, label = 'Loading…', className = '' }: SpinnerProps) {
  return (
    <span role="status" className={`spn spn--${variant} ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="spn__svg">
        {variant === 'default' && (
          <path
            className="spn__spin"
            d="M21.5 12C21.5 9.9938 20.8649 8.03909 19.6857 6.41604C18.5064 4.79299 16.8437 3.58491 14.9357 2.96496C13.0276 2.34501 10.9724 2.34501 9.06434 2.96496C7.15633 3.58491 5.49355 4.79299 4.31434 6.41604"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {variant === 'simple' && (
          <g className="spn__spin-group">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.16" strokeWidth="3" />
            <path
              d="M16.75 20.2272C18.4874 19.2241 19.8627 17.6968 20.6787 15.864C21.4947 14.0312 21.7095 11.9872 21.2924 10.0248C20.8753 8.06248 19.8476 6.28254 18.3567 4.94012C16.8658 3.59771 14.9882 2.76175 12.993 2.55204"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
        {variant === 'spinner' && (
          <g className="spn__spokes" transform="translate(0.75 0.75)" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path opacity="0.8" d="M4.1499 4.1499L7.0499 7.0499" />
            <path opacity="0.6" d="M1.25 11.25H5.25" />
            <path opacity="0.2" d="M11.25 17.25V21.25" />
            <path opacity="0.16" d="M15.4497 15.45L18.3497 18.35" />
            <path opacity="0.16" d="M17.25 11.25H21.25" />
            <path opacity="0.16" d="M15.4497 7.0499L18.3497 4.1499" />
            <path d="M11.25 1.25V5.25" />
            <path opacity="0.4" d="M4.1499 18.35L7.0499 15.45" />
          </g>
        )}
        {variant === 'wave' && (
          <g fill="currentColor">
            <circle className="spn__dot spn__dot--1" cx="3.5" cy="8" r="2" />
            <circle className="spn__dot spn__dot--2" cx="12" cy="12" r="2" />
            <circle className="spn__dot spn__dot--3" cx="20.5" cy="12" r="2" />
          </g>
        )}
      </svg>
      <span className="spn__label">{label}</span>
    </span>
  )
}
