import { useState } from 'react'
import type { ReactNode } from 'react'
import './AvtAvatar.css'

export type AvtSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 64 | 80
export type AvtVariant = 'fallback' | 'image' | 'empty'

interface AvtAvatarProps {
  size?: AvtSize
  /** fallback = initials on the primary tint, image = photo (falls back to initials if it fails), empty = user glyph */
  variant?: AvtVariant
  src?: string
  alt?: string
  /** Letters for the fallback variant, e.g. "A" or "+9". */
  initials?: ReactNode
  shape?: 'circle' | 'square'
  /** Small status dot at the bottom right. */
  indicator?: boolean
  /** Ring around the avatar (selected / focused state). */
  outerRing?: boolean
  /** Used inside <AvtAvatarGroup>: adds the 2px page-colour border that separates overlapping avatars. */
  grouped?: boolean
  className?: string
}

// Letter size steps with the avatar (Figma: 12px up to 24, 14px at 28).
const fontSize = (size: number) => (size <= 24 ? 12 : size <= 36 ? 14 : size <= 48 ? 16 : size <= 64 ? 22 : 28)

/** Figma "Avatar": 16–80px, circle or square, with image / initials / empty content, status indicator and outer ring. */
export function AvtAvatar({
  size = 36,
  variant = 'fallback',
  src,
  alt = '',
  initials = 'A',
  shape = 'circle',
  indicator = false,
  outerRing = false,
  grouped = false,
  className = '',
}: AvtAvatarProps) {
  const [failed, setFailed] = useState(false)
  const showImage = variant === 'image' && !!src && !failed
  const content = showImage ? (
    <img className="avt__img" src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
  ) : variant === 'empty' ? (
    <svg className="avt__empty" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="7" r="3" />
      <path d="M4 16.5c.7-2.6 3.2-4 6-4s5.3 1.4 6 4" />
    </svg>
  ) : (
    <span className="avt__initials" style={{ fontSize: fontSize(size) }}>{initials}</span>
  )

  return (
    <span
      className={`avt avt--${shape}${grouped ? ' avt--grouped' : ''}${outerRing ? ' has-ring' : ''}${showImage ? ' avt--image' : ''}${variant === 'empty' ? ' avt--empty' : ''} ${className}`}
      style={{ width: size, height: size }}
      role={showImage ? undefined : 'img'}
      aria-label={showImage ? undefined : alt || (typeof initials === 'string' ? initials : undefined)}
    >
      {content}
      {indicator && <span className="avt__dot" style={{ width: Math.max(6, size / 4), height: Math.max(6, size / 4) }} aria-hidden="true" />}
    </span>
  )
}

interface AvtAvatarGroupProps {
  size?: AvtSize
  children: ReactNode
  className?: string
}

// Figma overlaps: 16 and 20 -> 4px, 24 and 28 -> 6px; larger sizes keep the same ratio.
const overlap = (size: number) => (size <= 20 ? 4 : size <= 28 ? 6 : Math.round(size * 0.22))

/** Figma "Avatar Group": a row of overlapping avatars; pass <AvtAvatar grouped /> children (last one is often "+9"). */
export function AvtAvatarGroup({ size = 16, children, className = '' }: AvtAvatarGroupProps) {
  return (
    <span className={`avt-group ${className}`} role="group" style={{ ['--avt-overlap' as string]: `${overlap(size)}px` }}>
      {children}
    </span>
  )
}
