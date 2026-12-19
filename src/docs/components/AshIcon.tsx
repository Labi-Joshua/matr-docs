import type { CSSProperties } from 'react'
import './AshIcon.css'

/** Single-colour icon drawn from an SVG file with a CSS mask, so it takes the current text colour (and the theme).
 *  `size` is in design pixels: it is multiplied by the surrounding `--u` scale (1px unless a parent sets it). */
export function AshIcon({ src, size = 20, className = '' }: { src: string; size?: number; className?: string }) {
  const style = { '--m': `url("${src.replace(/"/g, '%22')}")`, '--n': size } as CSSProperties
  return <span aria-hidden="true" className={`ash-icon ${className}`} style={style} />
}
