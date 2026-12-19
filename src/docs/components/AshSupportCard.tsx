import help from '../../assets/dark-mode/app/help.svg'
import settings from '../../assets/dark-mode/app/settings.svg'
import signOut from '../../assets/dark-mode/app/sign-out.svg'
import { AshNavItem } from './AshNavItem'
import { AshThemeSwitch } from './AshThemeSwitch'
import type { AshThemeValue } from './ashTheme'
import './AshSupportCard.css'

interface AshSupportCardProps {
  /** Icon-only rail version (no theme switch). */
  minimized?: boolean
  theme?: AshThemeValue
  onThemeChange?: (value: AshThemeValue) => void
}

/** Sidebar footer card (Figma "Support Card"): Help centre, Settings, Theme Switch and Sign out. */
export function AshSupportCard({ minimized = false, theme, onThemeChange }: AshSupportCardProps) {
  if (minimized) {
    return (
      <div className="ash ash-support ash-support--min">
        <AshNavItem label="Help centre" icon={help} minimized />
        <AshNavItem label="Settings" icon={settings} minimized />
        <AshNavItem label="Sign out" icon={signOut} minimized />
      </div>
    )
  }
  return (
    <div className="ash ash-support">
      <AshNavItem label="Help centre" icon={help} />
      <AshNavItem label="Settings" icon={settings} />
      <div className="ash-support__theme">
        <AshThemeSwitch value={theme} onChange={onThemeChange} />
      </div>
      <div className="ash-support__divider" />
      <AshNavItem label="Sign out" icon={signOut} />
    </div>
  )
}
