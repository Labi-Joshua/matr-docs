import { useState } from 'react'
import type { CSSProperties } from 'react'
import { AshSidebar } from './AshSidebar'

// Sidebar, phone menu: the Drawer opens the Drawer profile (same panel, content swapped) and the Back button returns.
export function AshSidebarDrawerExample() {
  const [view, setView] = useState<'drawer' | 'drawer-profile'>('drawer')
  return (
    <div style={{ '--u': '0.5px' } as CSSProperties}>
      <AshSidebar
        variant={view}
        onOpenProfile={() => setView('drawer-profile')}
        onBack={() => setView('drawer')}
        onClose={() => setView('drawer')}
      />
    </div>
  )
}
