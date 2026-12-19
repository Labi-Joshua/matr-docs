import './DvdDivider.css'

export type DvdMargin = 0 | 1 | 2 | 4 | 6 | 8 | 10 | 12 | 16 | 20 | 40 | 60

interface DvdDividerProps {
  orientation?: 'horizontal' | 'vertical'
  /** Space on both sides of the line, in px (the Figma margin steps). */
  margin?: DvdMargin
  /** Dotted instead of solid. */
  dotted?: boolean
  className?: string
}

/** Figma "Divider": a 1px line (border colour at 12% alpha), horizontal or vertical, solid or dotted, with margin steps. */
export function DvdDivider({ orientation = 'horizontal', margin = 0, dotted = false, className = '' }: DvdDividerProps) {
  const vertical = orientation === 'vertical'
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={`dvd dvd--${orientation}${dotted ? ' dvd--dotted' : ''} ${className}`}
      style={vertical ? { marginInline: margin } : { marginBlock: margin }}
    />
  )
}
