import { useState } from 'react'
import { DlgButton } from './DlgDialog'
import type { DlgOverlay } from './DlgLayer'
import { DlgLayer } from './DlgLayer'
import { DlgOverlayPicker } from './DlgLive'
import type { DrwSide, DrwVariant } from './DrwDrawer'
import { DrwDrawer } from './DrwDrawer'
import './DrwLive.css'

const SIDES: { value: DrwSide; label: string }[] = [
  { value: 'left', label: '⬅️ Left' },
  { value: 'right', label: '➡️ Right' },
  { value: 'bottom', label: '⬇️ Bottom' },
  { value: 'top', label: '⬆️ Top' },
]

function Segmented<T extends string>({ label, value, onChange, items }: { label: string; value: T; onChange: (v: T) => void; items: { value: T; label: string }[] }) {
  return (
    <div className="drw-live__group">
      <span className="drw-live__label" id={`drw-${label}`}>{label}</span>
      <div className="dlg-picker" role="radiogroup" aria-labelledby={`drw-${label}`}>
        {items.map((i) => (
          <button
            key={i.value}
            type="button"
            role="radio"
            aria-checked={value === i.value}
            className={`dlg-picker__opt${value === i.value ? ' is-active' : ''}`}
            onClick={() => onChange(i.value)}
          >
            {i.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Live demo: choose the edge, variant, handle and overlay, then open the billing drawer for real. */
export function DrwLiveDemo() {
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState<DrwSide>('right')
  const [variant, setVariant] = useState<DrwVariant>('default')
  const [handle, setHandle] = useState(false)
  const [overlay, setOverlay] = useState<DlgOverlay>('black')
  return (
    <div className="drw-live">
      <Segmented label="Opens from" value={side} onChange={setSide} items={SIDES} />
      <Segmented
        label="Variant"
        value={variant}
        onChange={setVariant}
        items={[
          { value: 'default', label: 'Default' },
          { value: 'float', label: 'Float' },
        ]}
      />
      <div className="drw-live__group">
        <span className="drw-live__label" id="drw-overlay">Overlay</span>
        <DlgOverlayPicker value={overlay} onChange={setOverlay} options={['black', 'transparent', 'blur']} blurLabel="Blur Overlay" />
      </div>
      <label className="drw-live__check">
        <input type="checkbox" checked={handle} onChange={(e) => setHandle(e.target.checked)} />
        Handle
      </label>
      <DlgButton variant="primary" onClick={() => setOpen(true)} aria-haspopup="dialog">Open drawer</DlgButton>
      <DlgLayer open={open} onClose={() => setOpen(false)} overlay={overlay} side={side}>
        <DrwDrawer modal side={side} variant={variant} handle={handle} onClose={() => setOpen(false)} />
      </DlgLayer>
    </div>
  )
}
