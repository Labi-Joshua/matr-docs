import type { ReactNode } from 'react'

/** Small chip next to a version name. `latest` uses the primary tint; the default is the neutral fill. */
export function ClBadge({ latest = false, children }: { latest?: boolean; children: ReactNode }) {
  return <span className={`cl-badge${latest ? ' cl-badge--latest' : ''}`}>{children}</span>
}
