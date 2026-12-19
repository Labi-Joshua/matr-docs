import { useState } from 'react'
import { SidebarMenuItem } from './TpbSidebarKit'

// Menu items: Neutral, Accent and Strong variants with a lead icon, a badge and trailing actions. Click one to make it active.
export function TpbSidebarMenuItemsExample() {
  const [active, setActive] = useState('Neutral')
  return (
    <>
      <SidebarMenuItem label="Menu Item" badge="Label" variant="neutral" active={active === 'Neutral'} onClick={() => setActive('Neutral')} />
      <SidebarMenuItem label="Menu Item" badge="Label" variant="accent" active={active === 'Accent'} onClick={() => setActive('Accent')} />
      <SidebarMenuItem label="Menu Item" badge="Label" variant="strong" active={active === 'Strong'} onClick={() => setActive('Strong')} />
    </>
  )
}
