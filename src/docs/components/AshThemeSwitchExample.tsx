import { useState } from 'react'
import { resolveAshTheme } from './ashTheme'
import type { AshThemeValue } from './ashTheme'
import { AshThemeSwitch } from './AshThemeSwitch'

// Theme Switch: Dark, Light and System. Each switch re-themes its own frame through a scoped data-theme attribute,
// so the preview flips even when the page itself stays in the other theme ("System" follows the OS).
function Scoped({ initial }: { initial: AshThemeValue }) {
  const [value, setValue] = useState<AshThemeValue>(initial)
  return (
    <div data-theme={resolveAshTheme(value)} style={{ width: 266, padding: 12, borderRadius: 16, background: 'var(--bg-fill1)' }}>
      <AshThemeSwitch value={value} onChange={setValue} />
    </div>
  )
}

export function AshThemeSwitchExample() {
  return (
    <>
      <Scoped initial="dark" />
      <Scoped initial="light" />
      <Scoped initial="system" />
    </>
  )
}
