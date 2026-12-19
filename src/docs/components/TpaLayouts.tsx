import type { ReactNode } from 'react'
import { TpaScreen } from './TpaScreen'
import type { TpaDevice } from './tpaSizes'
import './TpaScreen.css'
import './TpaLayouts.css'

/** Dialog layout: the form sits in a bordered card over a dimmed page (`dim={false}` for the plain page). */
export function TpaDialogLayout({ children, dim = true }: { children: ReactNode; dim?: boolean }) {
  return (
    <div className={`tpa-overlay${dim ? '' : ' tpa-overlay--plain'}`}>
      <div className="tpa-card">{children}</div>
    </div>
  )
}

/** Image layout: artwork fills the left half, the form is centred in the right half. `inset` frames the art in a rounded panel. */
export function TpaImageLayout({ art, inset = false, children }: { art: string; inset?: boolean; children: ReactNode }) {
  return (
    <div className="tpa-split">
      <div className={`tpa-split__art${inset ? ' tpa-split__art--inset' : ''}`}>
        <img src={art} alt="" />
      </div>
      <div className="tpa-split__form">
        <div className="tpa-col">{children}</div>
      </div>
    </div>
  )
}

/** Simple layout: the form on the plain page, centred on desktop and full width on tablet and mobile. */
export function TpaSimpleLayout({ children }: { children: ReactNode }) {
  return (
    <div className="tpa-simple">
      <div className="tpa-col">{children}</div>
    </div>
  )
}

const DEVICES: { device: TpaDevice; caption: string; width: number }[] = [
  { device: 'desktop', caption: 'Desktop', width: 360 },
  { device: 'tablet', caption: 'Tablet', width: 150 },
  { device: 'mobile', caption: 'Mobile', width: 90 },
]

/** Figma "Responsive": the same layout at 1920 desktop, 768 tablet and 430 mobile, side by side. */
export function TpaDevices({ name, render }: { name: string; render: (device: TpaDevice) => ReactNode }) {
  return (
    <div className="tpa-devices">
      {DEVICES.map((d) => (
        <figure className="tpa-devices__item" key={d.device} style={{ width: d.width }}>
          <TpaScreen device={d.device} width={d.width} label={`${name}, ${d.caption.toLowerCase()}`}>
            {render(d.device)}
          </TpaScreen>
          <figcaption className="tpa-devices__caption">{d.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}
