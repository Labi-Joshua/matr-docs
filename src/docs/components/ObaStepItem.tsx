import type { ReactNode } from 'react'
import './ObaStepItem.css'

export type ObaStepState = 'default' | 'active' | 'done'

export interface ObaStepItemProps {
  /** The step title. */
  children: ReactNode
  description?: string
  /** Default is plain; Active adds a fill and a primary marker; Done swaps the icon for a success check. */
  state?: ObaStepState
  /** Swap the glyph inside the icon tile (20px, drawn with currentColor). */
  icon?: ReactNode
}

const TargetIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M18.3333 10C18.3333 14.6024 14.6024 18.3333 10 18.3333C5.39763 18.3333 1.66667 14.6024 1.66667 10C1.66667 5.39763 5.39763 1.66667 10 1.66667C14.6024 1.66667 18.3333 5.39763 18.3333 10ZM15 10C15 12.7614 12.7614 15 10 15C7.23858 15 5 12.7614 5 10C5 7.23858 7.23858 5 10 5C12.7614 5 15 7.23858 15 10ZM11.6667 10C11.6667 10.9205 10.9205 11.6667 10 11.6667C9.07953 11.6667 8.33333 10.9205 8.33333 10C8.33333 9.07953 9.07953 8.33333 10 8.33333C10.9205 8.33333 11.6667 9.07953 11.6667 10Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** Left-pane list row in the onboarding modal (welcome features and setup steps). */
export function ObaStepItem({ children, description, state = 'default', icon }: ObaStepItemProps) {
  return (
    <div className={`oba-step oba-step--${state}`} aria-current={state === 'active' ? 'step' : undefined}>
      <span className="oba-step__tile">{state === 'done' ? <CheckIcon /> : (icon ?? <TargetIcon />)}</span>
      <span className="oba-step__text">
        <span className="oba-step__title">{children}</span>
        {description && <span className="oba-step__desc">{description}</span>}
      </span>
      {state === 'active' && <span className="oba-step__marker" aria-hidden="true" />}
    </div>
  )
}
