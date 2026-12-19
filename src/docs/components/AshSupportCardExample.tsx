import { useState } from 'react'
import { AshSupportCard } from './AshSupportCard'
import type { AshThemeValue } from './ashTheme'

// Support Card: the full card (with the Theme Switch) and the minimized icon rail version.
export function AshSupportCardExample() {
  const [theme, setTheme] = useState<AshThemeValue>('dark')
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <div style={{ width: 272 }}>
        <AshSupportCard theme={theme} onThemeChange={setTheme} />
      </div>
      <AshSupportCard minimized />
    </div>
  )
}
