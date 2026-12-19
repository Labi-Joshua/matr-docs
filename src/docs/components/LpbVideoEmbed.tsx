import { useState } from 'react'
import { LpbIcon, LpbYouTubeMark } from './LpbIcon'
import './LpbVideoEmbed.css'

export interface LpbVideoEmbedProps {
  /** Poster image shown before playback. */
  poster: string
  /** Length chip in the bottom right corner. */
  duration?: string
  /** Name next to the brand mark in the top left chip. */
  source?: string
  /** Poster: the lesson video. Unavailable: shown when the resource fails to load. */
  state?: 'poster' | 'unavailable'
  /** Called when the play button is pressed. */
  onPlay?: () => void
  className?: string
}

/** Embedded lesson video (Figma "Video Embed"): a poster with source and length chips, or the "isn't available" state. */
export function LpbVideoEmbed({ poster, duration = '14:32', source = 'YouTube', state = 'poster', onPlay, className = '' }: LpbVideoEmbedProps) {
  const [playing, setPlaying] = useState(false)

  if (state === 'unavailable') {
    return (
      <div className={`lpb-video lpb-video--unavailable ${className}`} role="status">
        <span className="lpb-video__tile">
          <LpbIcon name="videoOff" size={20} />
        </span>
        <p className="lpb-video__title">This video isn’t available</p>
        <p className="lpb-video__note">It may have been removed or made private.</p>
      </div>
    )
  }

  return (
    <div className={`lpb-video ${className}`}>
      <img className="lpb-video__poster" src={poster} alt="" loading="lazy" decoding="async" />
      <span className="lpb-video__source">
        <LpbYouTubeMark size={12} />
        {source}
      </span>
      <button
        type="button"
        className={`lpb-video__play${playing ? ' is-playing' : ''}`}
        aria-label={playing ? 'Pause video' : `Play video, ${duration}`}
        aria-pressed={playing}
        onClick={() => {
          setPlaying((p) => !p)
          onPlay?.()
        }}
      >
        <LpbIcon name={playing ? 'check' : 'play'} size={playing ? 18 : 20} />
      </button>
      <span className="lpb-video__duration">{duration}</span>
    </div>
  )
}
