import type { CSSProperties } from 'react'
import './LgFramePreview.css'

export interface LgFrame {
  label: string
  /** Real frame size, used for the accessible name. */
  width: number
  height: number
  /** Preview box size in the Figma design (px). The row shrinks proportionally when it runs out of room. */
  previewWidth: number
  previewHeight: number
}

interface LgFramePreviewProps {
  frames: LgFrame[]
}

/** The four frame components drawn to scale next to each other, bottom-aligned, with their names underneath. */
export function LgFramePreview({ frames }: LgFramePreviewProps) {
  return (
    <div className="lg-frames">
      {frames.map((f) => (
        <figure key={f.label} className="lg-frames__item" style={{ flexBasis: f.previewWidth, flexGrow: 0 }}>
          <div
            className="lg-frames__box"
            role="img"
            aria-label={`${f.label} frame, ${f.width} by ${f.height}`}
            style={{ '--ratio': `${f.previewWidth} / ${f.previewHeight}` } as CSSProperties}
          />
          <figcaption className="lg-frames__label">{f.label}</figcaption>
        </figure>
      ))}
    </div>
  )
}
