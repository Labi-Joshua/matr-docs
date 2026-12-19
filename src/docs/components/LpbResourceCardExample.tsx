import thumbnail from '../../assets/docs/patterns/learning-paths/lpb-poster.webp'
import { LpbResourceCard } from './LpbResourceCard'

// Resource Card: a Video and an Article. Press the bookmark to save, the arrow to open.
export function LpbResourceCardExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', width: '100%' }}>
      <LpbResourceCard thumbnail={thumbnail} title="Mapping user flows" meta="UI/UX · Beginner" source="YouTube" length="14:32" type="video" />
      <LpbResourceCard thumbnail={thumbnail} title="Mapping user flows" meta="UI/UX · Beginner" source="YouTube" length="14:32" type="article" />
    </div>
  )
}
