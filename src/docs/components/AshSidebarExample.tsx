import { useState } from 'react'
import type { CSSProperties } from 'react'
import { AshSidebar } from './AshSidebar'
import type { AshThemeValue } from './ashTheme'

// Sidebar: the Expanded (desktop) and Rail (tablet) variants, each drawn at real size and shrunk with --u for the preview.
export function AshSidebarExample() {
  const [theme, setTheme] = useState<AshThemeValue>('dark')
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
      <div style={{ '--u': '0.5833px' } as CSSProperties}>
        <AshSidebar variant="expanded" pathsList theme={theme} onThemeChange={setTheme} />
      </div>
      <div style={{ '--u': '0.729px' } as CSSProperties}>
        <AshSidebar variant="rail" pathsList />
      </div>
    </div>
  )
}
