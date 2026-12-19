import './AshProgressRing.css'

export type AshProgress = 0 | 10 | 25 | 50 | 75 | 100

const STROKE = 2.88
const R = (18 - STROKE) / 2
const C = 2 * Math.PI * R

/** Compact 18px circular progress for a learning path (Figma "Progress Ring"): 0, 10, 25, 50, 75 or 100%. */
export function AshProgressRing({ progress = 0 }: { progress?: AshProgress }) {
  return (
    <svg
      className="ash ash-ring"
      viewBox="0 0 18 18"
      fill="none"
      role="img"
      aria-label={`${progress}% complete`}
    >
      <circle cx="9" cy="9" r={R} strokeWidth={STROKE} className="ash-ring__track" />
      {progress > 0 && (
        <circle
          cx="9"
          cy="9"
          r={R}
          strokeWidth={STROKE}
          className="ash-ring__value"
          strokeDasharray={`${(C * progress) / 100} ${C}`}
          transform="rotate(-90 9 9)"
        />
      )}
    </svg>
  )
}
