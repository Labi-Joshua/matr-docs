import type { CSSProperties } from 'react'
import './ThmRadiusModes.css'

const modes = [
  { label: 'Default', radius: 8 },
  { label: 'Flat', radius: 0 },
  { label: 'Rounded', radius: 9999 },
  { label: 'Fun', radius: 10 },
]

/** The same button in each radius mode (Figma "Radius modes", 48:7739). The button radius is the --thm-radius variable. */
export function ThmRadiusModes() {
  return (
    <div className="thm-radius">
      {modes.map((m) => (
        <div key={m.label} className="thm-radius__card">
          <span className="thm-radius__button" style={{ '--thm-radius': `${m.radius}px` } as CSSProperties}>
            Continue
          </span>
          <span className="thm-radius__label">{m.label}</span>
        </div>
      ))}
    </div>
  )
}
