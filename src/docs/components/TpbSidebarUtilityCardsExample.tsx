import { SidebarUtilityCard } from './TpbSidebarKit'

// Utility cards: install prompt (dismissible), credits, discount and copyright line.
export function TpbSidebarUtilityCardsExample() {
  return (
    <>
      <SidebarUtilityCard variant="app" />
      <SidebarUtilityCard variant="copyright" />
      <SidebarUtilityCard variant="credit" />
      <SidebarUtilityCard variant="discount" />
    </>
  )
}
