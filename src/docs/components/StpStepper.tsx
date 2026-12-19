import type { ReactNode } from 'react'
import './StpStepper.css'

export type StpVariant = 'bar' | 'bullet' | 'dot' | 'icon' | 'number' | 'progress-menu'
export type StpSize = 'medium' | 'small'

export interface StpStep {
  title: string
  description?: string
  /** Icon shown by the "icon" variant (defaults to a box). */
  icon?: ReactNode
}

export interface StpStepperProps {
  steps: StpStep[]
  /** Index of the current step, starting at 0. Earlier steps are complete, later ones upcoming. */
  current: number
  orientation?: 'horizontal' | 'vertical'
  variant?: StpVariant
  size?: StpSize
  /** Makes each step a button that reports its index. */
  onStepChange?: (index: number) => void
  className?: string
}

const CheckIcon = () => (
  <svg className="stp__glyph" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const StpBoxIcon = () => (
  <svg className="stp__glyph stp__glyph--lg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M17 13.5v-7a1.5 1.5 0 0 0-.8-1.3l-5.4-3a1.5 1.5 0 0 0-1.6 0l-5.4 3A1.5 1.5 0 0 0 3 6.5v7a1.5 1.5 0 0 0 .8 1.3l5.4 3a1.5 1.5 0 0 0 1.6 0l5.4-3a1.5 1.5 0 0 0 .8-1.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M3.3 5.8 10 10l6.7-4.2M10 17.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

type State = 'complete' | 'current' | 'upcoming'

/** The marker inside the step indicator for the "dot", "bullet", "icon" and "number" variants. */
function Marker({ variant, state, index, icon }: { variant: StpVariant; state: State; index: number; icon?: ReactNode }) {
  if (variant === 'icon') return <span className="stp__mark stp__mark--icon">{icon ?? <StpBoxIcon />}</span>
  if (variant === 'number') {
    return <span className="stp__mark stp__mark--box">{state === 'complete' ? <CheckIcon /> : <span className="stp__num">{index + 1}</span>}</span>
  }
  if (variant === 'dot') {
    return <span className="stp__mark stp__mark--box">{state === 'complete' ? <CheckIcon /> : <span className="stp__dot" />}</span>
  }
  // bullet: a dot in every state
  return (
    <span className="stp__mark stp__mark--box">
      <span className="stp__dot" />
    </span>
  )
}

/** Guides people through a sequence of steps. Horizontal or vertical, six styles, two sizes. */
export function StpStepper({
  steps,
  current,
  orientation = 'horizontal',
  variant = 'dot',
  size = 'medium',
  onStepChange,
  className = '',
}: StpStepperProps) {
  const stateOf = (i: number): State => (i < current ? 'complete' : i === current ? 'current' : 'upcoming')
  const root = `stp stp--${orientation} stp--${variant} stp--${size} ${className}`

  // Compact "Step 3 of 5" header with a progress bar and the current step's text.
  if (variant === 'progress-menu') {
    const step = steps[Math.min(current, steps.length - 1)]
    return (
      <div className={root} role="group" aria-label="Progress">
        <p className="stp__progress-label">
          Step {current + 1} of {steps.length}
        </p>
        <div className="stp__progress" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1}>
          <span className="stp__progress-fill" style={{ width: `${((current + 1) / steps.length) * 100}%` }} />
        </div>
        <div className="stp__text">
          <span className="stp__title">{step.title}</span>
          {step.description && <span className="stp__desc">{step.description}</span>}
        </div>
      </div>
    )
  }

  return (
    <ol className={root} aria-label="Steps">
      {steps.map((step, i) => {
        const state = stateOf(i)
        const interactive = !!onStepChange
        const text = (
          <span className="stp__text">
            <span className="stp__title">{step.title}</span>
            {step.description && <span className="stp__desc">{step.description}</span>}
          </span>
        )
        const body =
          variant === 'bar' ? (
            <>
              <span className="stp__bar" aria-hidden="true" />
              {text}
            </>
          ) : (
            <>
              <span className="stp__rail" aria-hidden="true">
                <span className="stp__line stp__line--before" />
                <Marker variant={variant} state={state} index={i} icon={step.icon} />
                <span className="stp__line stp__line--after" />
              </span>
              {text}
            </>
          )
        return (
          <li key={`${step.title}-${i}`} className={`stp__step is-${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            {interactive ? (
              <button type="button" className="stp__hit" onClick={() => onStepChange(i)}>
                {body}
              </button>
            ) : (
              <div className="stp__hit">{body}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
