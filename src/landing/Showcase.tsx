import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useInView, prefersReducedMotion } from '../hooks/useInView'
import { useThemed } from '../theme'
import introDark from '../assets/landing/showcase/intro-dark.webp'
import colorsDark from '../assets/landing/showcase/colors-dark.webp'
import buttonDark from '../assets/landing/showcase/button-dark.webp'
import introLight from '../assets/landing/showcase/intro-light.webp'
import colorsLight from '../assets/landing/showcase/colors-light.webp'
import buttonLight from '../assets/landing/showcase/button-light.webp'
import './Showcase.css'

// Figma "Showcase" 193:18377 (dark) / 146:5758 (light) / 195:9813 (phones) and the "Showcase / Docs pages" studies
// (216:11979 / 169:19824): real docs pages that sit at the top, scroll 460px, then cross-fade to the next page.
const PAGES = [
  { name: 'Introduction', dark: introDark, light: introLight },
  { name: 'Colors', dark: colorsDark, light: colorsLight },
  { name: 'Button', dark: buttonDark, light: buttonLight },
]

const STAGE_W = 1440
const FRAME_H = 634 // the stage is cropped flat at the bottom of its section
const SCROLL_PX = 460
const TOP_HOLD = 2600
const SCROLL_MS = 2200
const END_HOLD = 1600

export function Showcase() {
  const [frameRef, inView] = useInView<HTMLDivElement>(0.25)
  const hostRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [phoneCrop, setPhoneCrop] = useState(false)
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  // Per page: has it been scrolled? Kept (not reset) while the page fades out so it doesn't snap back mid-fade.
  const [scrolled, setScrolled] = useState<boolean[]>(() => PAGES.map(() => false))
  const pick = useThemed('dark', 'light')
  // Only the first page is needed to paint; the other two screenshots (~170KB) are fetched once the page has settled.
  const [warm, setWarm] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setWarm(true), 1800)
    return () => window.clearTimeout(id)
  }, [])

  // Scale the 1440-wide stage down to whatever width the section has; phones show the Figma crop at 0.62.
  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const measure = () => {
      const w = el.clientWidth
      const phone = window.innerWidth <= 640
      setPhoneCrop(phone)
      setScale(phone ? 0.62 : Math.min(1, w / STAGE_W))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Autoplay only while on screen, with the tab visible and motion allowed.
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return
    let t1 = 0
    let t2 = 0
    let cancelled = false
    const cycle = () => {
      if (cancelled) return
      if (document.hidden) {
        t1 = window.setTimeout(cycle, 800)
        return
      }
      const i = indexRef.current
      t1 = window.setTimeout(() => {
        setScrolled((s) => s.map((v, k) => (k === i ? true : v)))
        t2 = window.setTimeout(() => {
          const next = (i + 1) % PAGES.length
          indexRef.current = next
          // The incoming page is reset to the top in the same tick it starts fading in; the outgoing one keeps its scroll.
          setScrolled((s) => s.map((v, k) => (k === next ? false : v)))
          setIndex(next)
          cycle()
        }, SCROLL_MS + END_HOLD)
      }, TOP_HOLD)
    }
    cycle()
    return () => {
      cancelled = true
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [inView])

  const frameStyle: CSSProperties = { height: phoneCrop ? 300 : FRAME_H * scale }
  const stageStyle: CSSProperties = { transform: `scale(${scale})` }

  return (
    <section className="lshow" aria-label="Preview of the Matr Studio docs">
      <div className="lshow__host" ref={hostRef}>
        <div className={`lshow__frame${phoneCrop ? ' is-crop' : ''}`} style={frameStyle} ref={frameRef}>
          <div className="lshow__stage" style={stageStyle}>
            <div className="lshow__screen">
              {PAGES.map((p, i) => (
                <div
                  key={p.name}
                  className={`lshow__page${i === index ? ' is-active' : ''}${scrolled[i] ? ' is-scrolled' : ''}`}
                  style={{ '--scroll': `-${SCROLL_PX}px` } as CSSProperties}
                >
                  <img
                    src={i === 0 || warm ? (pick === 'dark' ? p.dark : p.light) : undefined}
                    alt=""
                    width={1280}
                    height={1600}
                    decoding="async"
                    loading={i === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

