import { ThmPathCard } from './ThmPathCard'
import './ThmModeCompare.css'

/**
 * Side-by-side light and dark panels (Figma "Colour modes", 48:7627). Each panel sets its own data-theme, so both modes
 * render truthfully whichever theme the docs page itself is in.
 */
export function ThmModeCompare() {
  return (
    <div className="thm-modes">
      <div className="thm-modes__panel" data-theme="light">
        <p className="thm-modes__label">Light mode</p>
        <ThmPathCard />
      </div>
      <div className="thm-modes__panel" data-theme="dark">
        <p className="thm-modes__label">Dark mode</p>
        <ThmPathCard />
      </div>
    </div>
  )
}
