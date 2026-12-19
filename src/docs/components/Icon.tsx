import type { CSSProperties } from 'react'

/** Single-colour icon drawn from an SVG file but painted with `currentColor`, so it follows the theme.
 *  The URL is quoted because Vite inlines small SVGs as data URIs containing parentheses and quotes, which would
 *  make an unquoted `url(...)` invalid and leave a solid square instead of the glyph. */
export function MaskIcon({ src, size = 20, className = '' }: { src: string; size?: number; className?: string }) {
  const value = `url("${src.replace(/"/g, '%22')}")`
  const style: CSSProperties = { width: size, height: size, WebkitMaskImage: value, maskImage: value }
  return <span aria-hidden="true" className={`docs-icon ${className}`} style={style} />
}

const svgProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const SunIcon = () => (
  <svg {...svgProps}>
    <circle cx="10" cy="10" r="3.5" />
    <path d="M10 2.5v1.5M10 16v1.5M2.5 10H4M16 10h1.5M4.7 4.7l1.06 1.06M14.24 14.24l1.06 1.06M4.7 15.3l1.06-1.06M14.24 5.76l1.06-1.06" />
  </svg>
)

export const MoonIcon = () => (
  <svg {...svgProps}>
    <path d="M16.5 11.4A6.5 6.5 0 1 1 8.6 3.5a5.2 5.2 0 0 0 7.9 7.9Z" />
  </svg>
)

export const MenuIcon = () => (
  <svg {...svgProps}>
    <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" />
  </svg>
)

export const CloseIcon = () => (
  <svg {...svgProps}>
    <path d="M5 5l10 10M15 5L5 15" />
  </svg>
)
