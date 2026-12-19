import type { ReactNode } from 'react'
import './ObaHelpChip.css'

export interface ObaHelpChipProps {
  /** Chip label, e.g. "Help centre". */
  children: ReactNode
  /** Where the chip links to. Without it the chip renders as a button (wire up onClick). */
  href?: string
  onClick?: () => void
  /** Swap the glyph (16px, drawn with currentColor). */
  icon?: ReactNode
}

const BookOpenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M8 4.66667V14M8 4.66667C8 3.95942 7.71905 3.28115 7.21895 2.78105C6.71885 2.28095 6.04058 2 5.33333 2H2C1.82319 2 1.65362 2.07024 1.5286 2.19526C1.40357 2.32029 1.33333 2.48986 1.33333 2.66667V11.3333C1.33333 11.5101 1.40357 11.6797 1.5286 11.8047C1.65362 11.9298 1.82319 12 2 12H6C6.53043 12 7.03914 12.2107 7.41421 12.5858C7.78929 12.9609 8 13.4696 8 14M8 4.66667C8 3.95942 8.28095 3.28115 8.78105 2.78105C9.28114 2.28095 9.95942 2 10.6667 2H14C14.1768 2 14.3464 2.07024 14.4714 2.19526C14.5964 2.32029 14.6667 2.48986 14.6667 2.66667V11.3333C14.6667 11.5101 14.5964 11.6797 14.4714 11.8047C14.3464 11.9298 14.1768 12 14 12H10C9.46957 12 8.96086 12.2107 8.58579 12.5858C8.21071 12.9609 8 13.4696 8 14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** Small help link chip for the onboarding modal footer. */
export function ObaHelpChip({ children, href, onClick, icon }: ObaHelpChipProps) {
  const content = (
    <>
      <span className="oba-chip__icon">{icon ?? <BookOpenIcon />}</span>
      <span>{children}</span>
    </>
  )
  return href ? (
    <a className="oba-chip" href={href} onClick={onClick}>
      {content}
    </a>
  ) : (
    <button type="button" className="oba-chip" onClick={onClick}>
      {content}
    </button>
  )
}
