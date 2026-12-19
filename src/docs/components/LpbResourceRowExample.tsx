import { LpbResourceRow } from './LpbResourceRow'

// Resource Row: leading Icon and leading Brand logo. Hover a row to see the Hover state.
export function LpbResourceRowExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', maxWidth: 640 }}>
      <LpbResourceRow leading="icon" title="Design Systems in Figma: full course" meta="Video · 1 h 12 min · YouTube" type="video" />
      <LpbResourceRow leading="brand-logo" title="Design Systems in Figma: full course" meta="Video · 1 h 12 min · YouTube" type="video" />
    </div>
  )
}
