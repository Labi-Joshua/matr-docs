import type { ReactNode } from 'react'

// Small stroke icon set used by the Learning Paths part B components (Video Embed ... Completion Modal).
// 24px grid, 1.8 stroke, painted with currentColor so every icon follows the theme.

const PATHS: Record<string, ReactNode> = {
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />,
  circlePlay: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m10 8.2 5.6 3.8-5.6 3.8z" />
    </>
  ),
  videoOff: (
    <>
      <path d="M16 16v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L22 8v8" />
      <path d="m2 2 20 20" />
    </>
  ),
  fileText: (
    <>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
    </>
  ),
  external: <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />,
  arrowLeft: <path d="M19 12H5m7-7-7 7 7 7" />,
  arrowRight: <path d="M5 12h14m-7-7 7 7-7 7" />,
  check: <path d="M20 6 9 17l-5-5" />,
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  star: <path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" />,
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M4 16V5a2 2 0 0 1 2-2h11" />
    </>
  ),
  barChart: <path d="M3 21h18M6 21V10m6 11V4m6 17v-7" />,
  bookOpen: <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </>
  ),
  shapes: (
    <>
      <path d="m12 3 3.2 6H8.8z" />
      <circle cx="17.5" cy="17.5" r="3.5" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </>
  ),
}

export type LpbIconName = keyof typeof PATHS

export function LpbIcon({ name, size = 16, filled = false, className = '' }: { name: LpbIconName; size?: number; filled?: boolean; className?: string }) {
  return (
    <svg
      className={`lpb-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  )
}

/** YouTube brand mark: the red rounded rectangle with the white play triangle. */
export function LpbYouTubeMark({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 10) / 14} viewBox="0 0 14 10" aria-hidden="true" focusable="false">
      <rect width="14" height="10" rx="3" fill="#f03" />
      <path d="M5.6 3 9.4 5 5.6 7z" fill="#fff" />
    </svg>
  )
}
