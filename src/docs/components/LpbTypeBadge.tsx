import './LpbTypeBadge.css'

export type LpbResourceType = 'video' | 'article' | 'tool'

const LABEL: Record<LpbResourceType, string> = { video: 'Video', article: 'Article', tool: 'Tool' }

/** Resource type pill (Video, Article or Tool) used by Resource Card and Resource Row. */
export function LpbTypeBadge({ type = 'video', dot = false }: { type?: LpbResourceType; dot?: boolean }) {
  return (
    <span className={`lpb-type lpb-type--${type}`}>
      {dot && <span className="lpb-type__dot" aria-hidden="true" />}
      {LABEL[type]}
    </span>
  )
}
