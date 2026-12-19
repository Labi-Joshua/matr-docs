import poster from '../../assets/docs/patterns/learning-paths/lpb-poster.webp'
import { LpbVideoEmbed } from './LpbVideoEmbed'

// Video Embed: the poster state (press play) and the Unavailable state shown when the resource fails to load.
export function LpbVideoEmbedExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', maxWidth: 640 }}>
      <LpbVideoEmbed poster={poster} duration="14:32" source="YouTube" />
      <LpbVideoEmbed poster={poster} state="unavailable" />
    </div>
  )
}
