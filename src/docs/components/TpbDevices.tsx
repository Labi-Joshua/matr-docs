import type { ReactNode } from 'react'
import './TpbDevices.css'

/** Figma "Devices": Desktop, Tablet and Mobile screens side by side on a fill1 panel, each with a caption. */
export function TpbDevices({ desktop, tablet, mobile }: { desktop: ReactNode; tablet: ReactNode; mobile: ReactNode }) {
  const items = [
    { name: 'Desktop', node: desktop },
    { name: 'Tablet', node: tablet },
    { name: 'Mobile', node: mobile },
  ]
  return (
    <div className="tpb-devices">
      {items.map((d) => (
        <figure key={d.name} className={`tpb-devices__item tpb-devices__item--${d.name.toLowerCase()}`}>
          <div className="tpb-devices__screen">{d.node}</div>
          <figcaption className="tpb-devices__caption">{d.name}</figcaption>
        </figure>
      ))}
    </div>
  )
}
