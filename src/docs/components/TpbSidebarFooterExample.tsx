import { SidebarFooter } from './TpbSidebarKit'

// Footer variants: avatar with voice channel controls, with email, with name only and with status.
export function TpbSidebarFooterExample() {
  return (
    <>
      <SidebarFooter variant="voice" />
      <SidebarFooter variant="email" />
      <SidebarFooter variant="name" />
      <SidebarFooter variant="status" />
    </>
  )
}
