import { useState } from 'react'
import type { DlgOverlay } from './DlgLayer'
import { DlgLayer } from './DlgLayer'
import { DlgButton, DlgDialog } from './DlgDialog'
import { DlgSignIn, DlgSignUp } from './DlgPresets'
import { MaskIcon } from './Icon'
import save from '../../assets/docs/components/dialog/save.svg'
import './DlgLive.css'

const OVERLAYS: { value: DlgOverlay; label: string }[] = [
  { value: 'black', label: 'Black Overlay' },
  { value: 'transparent', label: 'Transparent' },
  { value: 'white', label: 'White Overlay' },
  { value: 'blur', label: 'Blur' },
]

/** Segmented control for choosing the overlay style of the live demos (radio group semantics). */
export function DlgOverlayPicker({
  value,
  onChange,
  options,
  blurLabel = 'Blur',
}: {
  value: DlgOverlay
  onChange: (v: DlgOverlay) => void
  /** Limit the choices (the drawer has no white overlay). */
  options?: DlgOverlay[]
  blurLabel?: string
}) {
  return (
    <div className="dlg-picker" role="radiogroup" aria-label="Overlay">
      {OVERLAYS.filter((o) => !options || options.includes(o.value)).map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          className={`dlg-picker__opt${value === o.value ? ' is-active' : ''}`}
          onClick={() => onChange(o.value)}
        >
          {o.value === 'blur' ? blurLabel : o.label}
        </button>
      ))}
    </div>
  )
}

/** Live demo: pick an overlay, then open the "Unsaved changes" dialog for real (focus trap, Esc, overlay click). */
export function DlgLiveDemo() {
  const [open, setOpen] = useState(false)
  const [overlay, setOverlay] = useState<DlgOverlay>('black')
  return (
    <div className="dlg-live">
      <DlgOverlayPicker value={overlay} onChange={setOverlay} />
      <DlgButton variant="primary" onClick={() => setOpen(true)} aria-haspopup="dialog">Open dialog</DlgButton>
      <DlgLayer open={open} onClose={() => setOpen(false)} overlay={overlay}>
        <DlgDialog
          modal
          icon={<MaskIcon src={save} size={20} />}
          title="Unsaved changes"
          description="You have unsaved changes in this section. If you leave now, these edits will be lost."
          onClose={() => setOpen(false)}
          footer={
            <>
              <DlgButton onClick={() => setOpen(false)}>Cancel</DlgButton>
              <DlgButton variant="primary" data-autofocus onClick={() => setOpen(false)}>Continue</DlgButton>
            </>
          }
        />
      </DlgLayer>
    </div>
  )
}

/** Live demo for the presets: open the Sign In or Sign Up dialog. */
export function DlgPresetsLiveDemo() {
  const [open, setOpen] = useState<'in' | 'up' | null>(null)
  const close = () => setOpen(null)
  return (
    <div className="dlg-live">
      <DlgButton onClick={() => setOpen('in')} aria-haspopup="dialog">Open Sign In</DlgButton>
      <DlgButton onClick={() => setOpen('up')} aria-haspopup="dialog">Open Sign Up</DlgButton>
      <DlgLayer open={open !== null} onClose={close} overlay="black">
        {open === 'up' ? <DlgSignUp modal onClose={close} /> : <DlgSignIn modal onClose={close} />}
      </DlgLayer>
    </div>
  )
}
