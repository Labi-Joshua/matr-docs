import { AshSearchField } from './AshSearchField'

// Search Field: the Field (desktop) and the Compact icon button (tablet and phone).
export function AshSearchFieldExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
      <div style={{ width: 320 }}>
        <AshSearchField variant="field" placeholder="Search paths and resources" shortcut />
      </div>
      <AshSearchField variant="compact" />
    </div>
  )
}
