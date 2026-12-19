import { SidebarHeader } from './TpbSidebarKit'

// Header variants: workspace with email, with ellipsis, with plus button and with a status line.
export function TpbSidebarHeaderExample() {
  return (
    <>
      <SidebarHeader variant="email" />
      <SidebarHeader variant="ellipsis" />
      <SidebarHeader variant="plus" />
      <SidebarHeader variant="status" />
    </>
  )
}
