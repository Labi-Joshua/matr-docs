import { useState } from 'react'
import { SidebarAppScreen } from './TpbSidebarScreens'

// Sidebar layouts: Analytics and Calendar, expanded or minimized. Menu items, group headers and calendar checkboxes are live.
export function TpbSidebarLayoutsExample() {
  const [minimized, setMinimized] = useState(false)
  return (
    <>
      <label className="sb-toggle">
        <input type="checkbox" checked={minimized} onChange={(e) => setMinimized(e.target.checked)} /> Minimized
      </label>
      <SidebarAppScreen layout="analytics" minimized={minimized} maxWidth={640} />
      <SidebarAppScreen layout="calendar" minimized={minimized} maxWidth={640} />
    </>
  )
}
