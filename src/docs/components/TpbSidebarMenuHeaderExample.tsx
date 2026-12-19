import { useState } from 'react'
import { SidebarMenuHeader } from './TpbSidebarKit'

// Menu header: Normal case, Prominent (uppercase) and Capitalized. Click a header to collapse or expand its group.
export function TpbSidebarMenuHeaderExample() {
  const [open, setOpen] = useState({ a: true, b: true, c: true })
  const toggle = (k: 'a' | 'b' | 'c') => () => setOpen((o) => ({ ...o, [k]: !o[k] }))
  return (
    <>
      <SidebarMenuHeader label="Header" font="normal" open={open.a} onToggle={toggle('a')} />
      <SidebarMenuHeader label="Header" font="prominent" open={open.b} onToggle={toggle('b')} />
      <SidebarMenuHeader label="Header" font="capitalized" open={open.c} onToggle={toggle('c')} />
    </>
  )
}
