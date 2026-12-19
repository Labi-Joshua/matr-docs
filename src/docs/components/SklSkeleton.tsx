import type { CSSProperties } from 'react'
import './SklSkeleton.css'

export type SkeletonVariant =
  | 'list---avatar-single-line'
  | 'list---user-profile-messages'
  | 'list---avatar-double-line'
  | 'list---cards'

export type SkeletonPulse = 'pulse-1' | 'pulse-2'

interface SkeletonBaseProps {
  /** Which shade the pulse starts from (Figma "Animation State": Pulse 1 = fill 2, Pulse 2 = fill 1). */
  animationState?: SkeletonPulse
  className?: string
  style?: CSSProperties
}

/** The pulsing block every skeleton is built from. It gently alternates between two fills; static with reduced motion. */
export function SkeletonBase({ animationState = 'pulse-2', className = '', style }: SkeletonBaseProps) {
  return <span aria-hidden="true" className={`skl-base skl-base--${animationState} ${className}`} style={style} />
}

const rows = (n: number) => Array.from({ length: n }, (_, i) => i)

interface SkeletonProps {
  variant?: SkeletonVariant
  /** Announced to screen readers while the content loads. */
  label?: string
  className?: string
}

/**
 * Skeleton (Figma "Skeleton", 15 variants; four list/card layouts are drawn here): placeholder blocks that show
 * where content will appear while it is still loading. Built only from SkeletonBase.
 */
export function Skeleton({ variant = 'list---avatar-single-line', label = 'Loading content', className = '' }: SkeletonProps) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className={`skl skl--${variant} ${className}`}>
      <span className="skl__label">{label}</span>
      {variant === 'list---avatar-single-line' &&
        rows(3).map((i) => (
          <div className="skl__row" key={i}>
            <SkeletonBase className="skl__avatar" />
            <SkeletonBase className="skl__line skl__line--fill" />
          </div>
        ))}

      {variant === 'list---user-profile-messages' &&
        rows(3).map((i) => (
          <div className="skl__row" key={i}>
            <SkeletonBase className="skl__avatar" />
            <div className="skl__col">
              <div className="skl__split">
                <SkeletonBase className="skl__line skl__line--name" />
                <SkeletonBase className="skl__line skl__line--time" />
              </div>
              <SkeletonBase className="skl__line skl__line--message" />
            </div>
          </div>
        ))}

      {variant === 'list---avatar-double-line' &&
        rows(3).map((i) => (
          <div className="skl__row" key={i}>
            <SkeletonBase className="skl__avatar" />
            <div className="skl__col">
              <SkeletonBase className="skl__line skl__line--full" />
              <SkeletonBase className="skl__line skl__line--short" />
            </div>
          </div>
        ))}

      {variant === 'list---cards' &&
        rows(3).map((i) => (
          <div className="skl__card" key={i}>
            <div className="skl__card-head">
              <SkeletonBase className="skl__avatar" />
              <div className="skl__col">
                <SkeletonBase className="skl__line skl__line--full" />
                <SkeletonBase className="skl__line skl__line--half" />
              </div>
            </div>
            <div className="skl__col">
              <SkeletonBase className="skl__line skl__line--full" />
              <SkeletonBase className="skl__line skl__line--tail" />
            </div>
          </div>
        ))}
    </div>
  )
}
