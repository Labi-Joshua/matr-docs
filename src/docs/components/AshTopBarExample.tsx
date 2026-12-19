import type { CSSProperties } from 'react'
import { AshTopBar } from './AshTopBar'

// Top Bar: Desktop (breadcrumb, search, submit, notifications, profile), Tablet (compact search) and Mobile (menu, logo, search, notifications).
export function AshTopBarExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
      <div style={{ '--u': '0.5714px' } as CSSProperties}>
        <AshTopBar device="desktop" breadcrumb={['Learn', 'Home']} />
      </div>
      <div style={{ '--u': '0.727px' } as CSSProperties}>
        <AshTopBar device="tablet" breadcrumb={['Learn', 'Home']} />
      </div>
      <AshTopBar device="mobile" />
    </div>
  )
}
