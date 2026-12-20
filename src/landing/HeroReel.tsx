import { useEffect, useRef } from 'react'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import './HeroReel.css'

// The Matr Studio brand reel (public/media/matr-reel.mp4, 1600w H.264, no audio) sits under the hero copy.
// It only plays while on screen and the tab is visible; reduced-motion visitors get the still poster.
export function HeroReel() {
  const [frameRef, inView] = useInView<HTMLDivElement>(0.25)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v || prefersReducedMotion()) return
    const sync = () => {
      if (inView && !document.hidden) void v.play().catch(() => {})
      else v.pause()
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [inView])

  return (
    <section className="lreel">
      <div className="lreel__frame" ref={frameRef}>
        <video
          ref={videoRef}
          className="lreel__video"
          src="/media/matr-reel.mp4"
          poster="/media/matr-reel-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Matr Studio brand reel"
        />
      </div>
    </section>
  )
}
