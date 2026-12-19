import art from '../../assets/seen/celebration-art.svg'
import artLight from '../../assets/seen/celebration-art-light.svg'
import { ThemedImg } from '../../components/ThemedImg'

/** Header illustration for the Completion Modal (Figma "Celebration Art"): a rocket lifting off through clouds.
 *  The clouds at the bottom match the page background, so there are separate dark and light artworks. */
export function LpbCelebrationArt({ className = '' }: { className?: string }) {
  return <ThemedImg className={className} dark={art} light={artLight} alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
}
