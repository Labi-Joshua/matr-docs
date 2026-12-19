import { useState } from 'react'
import house from '../../assets/dark-mode/app/house.svg'
import { AshNavItem } from './AshNavItem'

// Nav Item: a Default and an Active link. Add `count` for a badge, `minimized` for the icon-only rail version.
export function AshNavItemExample() {
  const [active, setActive] = useState(true)
  return (
    <>
      <div style={{ width: 240 }}>
        <AshNavItem label="Home" icon={house} active={!active} onClick={() => setActive(false)} />
      </div>
      <div style={{ width: 240 }}>
        <AshNavItem label="Home" icon={house} active={active} onClick={() => setActive(true)} />
      </div>
    </>
  )
}
