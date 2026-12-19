import coverBrand from '../../assets/docs/patterns/learning-paths/cover-brand.webp'
import coverUiUx from '../../assets/docs/patterns/learning-paths/cover-ui-ux.webp'
import type { LpaTopic } from './lpaTopics'
import './LpaPathCover.css'


// UI/UX and Brand use the photo covers from the design; the other topics get generated art from the utility colours.
const photos: Partial<Record<LpaTopic, string>> = { 'UI/UX': coverUiUx, Brand: coverBrand }
const hues: Record<string, string> = {
  Product: 'var(--primary-key)',
  SEO: 'var(--green-text)',
  'Social media': 'var(--cursor-pink)',
  'Design systems': 'var(--cursor-violet)',
  'Dev handoff': 'var(--cursor-blue)',
}

interface LpaPathCoverProps {
  topic?: LpaTopic
  /** Resize freely: the cover fills its container (use `width`/`height` or CSS). */
  width?: number | string
  height?: number | string
  className?: string
}

/** Generated cover art for a learning path, one per topic. Fills its container; shapes scale with it. */
export function LpaPathCover({ topic = 'UI/UX', width = '100%', height = '100%', className = '' }: LpaPathCoverProps) {
  const photo = photos[topic]
  return (
    <div className={`lpa-cover ${className}`} style={{ width, height, ['--lpa-hue' as string]: hues[topic] }} role="img" aria-label={`${topic} path cover`}>
      {photo ? (
        <img className="lpa-cover__img" src={photo} alt="" loading="lazy" decoding="async" />
      ) : (
        <svg className="lpa-cover__art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="320" height="180" className="lpa-cover__bg" />
          <circle cx="250" cy="40" r="86" className="lpa-cover__blob lpa-cover__blob--a" />
          <circle cx="60" cy="170" r="110" className="lpa-cover__blob lpa-cover__blob--b" />
          <rect x="96" y="58" width="128" height="64" rx="12" className="lpa-cover__card" />
          <rect x="110" y="74" width="56" height="8" rx="4" className="lpa-cover__line" />
          <rect x="110" y="92" width="96" height="6" rx="3" className="lpa-cover__line lpa-cover__line--soft" />
        </svg>
      )}
    </div>
  )
}
