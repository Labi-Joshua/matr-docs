import { useId } from 'react'
import './PrgProgress.css'

export interface PrgLinearProps {
  /** 0–100. Ignored when `indeterminate`. */
  value?: number
  label?: string
  description?: string
  /** Detailed: label, percentage and description above and below the bar. Simplified: bar with the percentage beside it. */
  variant?: 'detailed' | 'simplified'
  showLabel?: boolean
  showPercentage?: boolean
  showDescription?: boolean
  /** Unknown duration: the bar slides back and forth (still for reduced motion). */
  indeterminate?: boolean
  className?: string
}

const clamp = (n: number) => Math.min(100, Math.max(0, n))

/** Figma "Progress Bar": linear progress, detailed or simplified. role="progressbar" with aria-valuenow. */
export function PrgLinear({
  value = 50,
  label = 'Label',
  description = 'Enter info description here',
  variant = 'detailed',
  showLabel = true,
  showPercentage = true,
  showDescription = true,
  indeterminate = false,
  className = '',
}: PrgLinearProps) {
  const id = useId()
  const v = clamp(value)
  const track = (
    <div
      className={`prg__track${indeterminate ? ' is-indeterminate' : ''}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : Math.round(v)}
      aria-labelledby={showLabel && variant === 'detailed' ? `${id}-label` : undefined}
      aria-label={showLabel && variant === 'detailed' ? undefined : label}
    >
      <div className="prg__bar" style={indeterminate ? undefined : { width: `${v}%` }} />
    </div>
  )

  if (variant === 'simplified') {
    return (
      <div className={`prg prg--simplified ${className}`.trim()}>
        {track}
        {showPercentage && <span className="prg__percent">{indeterminate ? '…' : `${Math.round(v)}%`}</span>}
      </div>
    )
  }
  return (
    <div className={`prg prg--detailed ${className}`.trim()}>
      {(showLabel || showPercentage) && (
        <div className="prg__head">
          {showLabel && <span className="prg__label" id={`${id}-label`}>{label}</span>}
          {showPercentage && <span className="prg__percent">{indeterminate ? '…' : `${Math.round(v)}%`}</span>}
        </div>
      )}
      {track}
      {showDescription && <p className="prg__desc">{description}</p>}
    </div>
  )
}

export interface PrgCircularProps {
  /** 0–100 (the Figma options are 0, 25, 50, 75 and 100). */
  value?: number
  variant?: 'circular' | 'semi-circle'
  size?: 40 | 60 | 80 | 128
  showPercentage?: boolean
  /** Small text under the percentage (shown from size 80 up). */
  subLabel?: string
  showSubLabel?: boolean
  label?: string
}

/** Figma "Progress Bar / Circular": a ring (or half ring) with the percentage in the middle. */
export function PrgCircular({
  value = 0,
  variant = 'circular',
  size = 40,
  showPercentage = true,
  subLabel = 'Label',
  showSubLabel = false,
  label = 'Progress',
}: PrgCircularProps) {
  const v = clamp(value)
  const stroke = Math.max(4, Math.round(size * 0.1))
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const semi = variant === 'semi-circle'
  const arc = semi ? circumference / 2 : circumference
  const filled = (arc * v) / 100
  const height = semi ? size / 2 + stroke / 2 : size
  // semi-circle: the ring starts on the left and sweeps over the top
  const rotate = semi ? 180 : -90
  const fontSize = size >= 128 ? 24 : size >= 80 ? 16 : size >= 60 ? 12 : 10

  return (
    <div
      className={`prg-circ prg-circ--${variant}`}
      style={{ width: size, height }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v)}
      aria-label={label}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ height: size }} aria-hidden="true">
        <g transform={`rotate(${rotate} ${size / 2} ${size / 2})`}>
          <circle className="prg-circ__track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeDasharray={`${arc} ${circumference}`} strokeLinecap="round" />
          <circle
            className="prg-circ__fill"
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            strokeDasharray={`${filled} ${circumference}`}
            strokeLinecap="round"
            style={{ opacity: v === 0 ? 0 : 1 }}
          />
        </g>
      </svg>
      {(showPercentage || showSubLabel) && (
        <div className="prg-circ__text" style={{ fontSize }}>
          {showPercentage && <span className="prg-circ__percent">{Math.round(v)}%</span>}
          {showSubLabel && size >= 80 && <span className="prg-circ__sub">{subLabel}</span>}
        </div>
      )}
    </div>
  )
}
