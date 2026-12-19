import type { ReactNode } from 'react'
import type { DlgOverlay } from './DlgLayer'
import './DlgStage.css'

interface DlgStageProps {
  overlay: DlgOverlay
  /** Where the (scaled) panel sits: centred dialog, or against the right edge for a drawer. */
  align?: 'center' | 'end'
  /** Scale of the miniature; the Figma thumbnails draw the 1x component at one third. */
  scale?: number
  /** Natural (1x) height of the content, needed for panels that fill the stage (drawers). */
  naturalHeight?: number
  /** Accessible description of what the thumbnail shows. */
  label: string
  children: ReactNode
}

/** Figma "Dialog" / "Drawer" preview stage: a 640 x 341 overlay frame holding a one-third-scale copy of the component. */
export function DlgStage({ overlay, align = 'center', scale = 1 / 3, naturalHeight, label, children }: DlgStageProps) {
  return (
    <div className={`dlg-stage dlg-stage--${overlay} dlg-stage--${align}`} role="img" aria-label={label}>
      <div className="dlg-stage__zoom" style={{ zoom: scale, height: naturalHeight }} inert>
        {children}
      </div>
    </div>
  )
}
