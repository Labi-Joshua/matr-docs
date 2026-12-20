import { useEffect, useState, type CSSProperties } from 'react'
import newspaper from '../assets/landing/release/newspaper-art.svg'
import calendar from '../assets/landing/release/calendar-art.svg'
import gift from '../assets/landing/release/gift-art.svg'
import bell from '../assets/landing/release/bell-art.svg'
import plane from '../assets/landing/release/plane-art.svg'
import envelope from '../assets/landing/release/envelope-art.svg'
import megaphone from '../assets/landing/release/megaphone-art.svg'
import clipboard from '../assets/landing/release/clipboard-art.svg'
import rocket from '../assets/landing/release/rocket-art.svg'
import tag from '../assets/landing/release/tag-art.svg'
import { Link } from '../components/Link'
import { DOCS } from '../docs/paths'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import './WhoItsFor.css' // shares the .lp-pill button style
import './ReleaseNotes.css'

// Release notes (Figma 193:19207 dark / 146:6562 light / 195:10643 mobile).
// Desktop: two clusters of illustrated tiles flank the copy. dx/dy are the tile centre's offset from the section
// centre in the 1920 design. Below 1200px only the five "strip" tiles show, in a row above the copy (as in the mobile frame).
// size: A = 74.88, B = 90.48 (rotated), C = 106.08 in the design; `art` is the exported art width relative to that.
type Tone = 'raised' | 'fill' | 'ink' | 'brand'
interface Tile {
  key: string
  art: string
  dx: number
  dy: number
  size: 'a' | 'b' | 'c'
  tone: Tone
  rot?: number
  /** Exported art width / tile width (art SVGs include their own padding and rotation). */
  af: number
  /** Rotated-bounding-box factor of the tile (used to size its layout box). */
  bb?: number
  strip?: boolean
}

const tiles: Tile[] = [
  { key: 'newspaper', art: newspaper, dx: 523.44, dy: 137.44, size: 'a', tone: 'fill', af: 65 / 74.88 },
  { key: 'calendar', art: calendar, dx: 523.44, dy: -145.56, size: 'a', tone: 'ink', af: 65 / 74.88 },
  { key: 'gift', art: gift, dx: -523.56, dy: 137.44, size: 'a', tone: 'raised', af: 65 / 74.88 },
  { key: 'bell', art: bell, dx: -523.56, dy: -145.56, size: 'a', tone: 'raised', af: 65 / 74.88 },
  { key: 'plane', art: plane, dx: -573.74, dy: -88.28, size: 'b', tone: 'brand', rot: 6, bb: 1.099, af: 86 / 90.48, strip: true },
  { key: 'envelope', art: envelope, dx: -604.96, dy: -17.96, size: 'c', tone: 'raised', af: 92 / 106.08, strip: true },
  { key: 'megaphone', art: megaphone, dx: -546.99, dy: 63.12, size: 'b', tone: 'ink', rot: -5, bb: 1.083, af: 85 / 90.48, strip: true },
  { key: 'clipboard', art: clipboard, dx: 573.72, dy: -97.74, size: 'b', tone: 'raised', rot: -6, bb: 1.099, af: 86 / 90.48, strip: true },
  { key: 'rocket', art: rocket, dx: 605.04, dy: -17.96, size: 'c', tone: 'brand', af: 92 / 106.08, strip: true },
  { key: 'tag', art: tag, dx: 547.12, dy: 71.01, size: 'b', tone: 'raised', rot: 5, bb: 1.083, af: 85 / 90.48 },
]

const SIZE = { a: 74.88, b: 90.48, c: 106.08 }
const SWAP_MS = 2600

/** Phone/tablet strip (below 1200px): five overlapping 64px tiles in a row. Tiles swap places along the row too;
 *  centres[i] is where slot i's tile centre sits, so a tile moves by the difference between its slot and its own. */
const strip = tiles.filter((t) => t.strip)
const STRIP_W = strip.map((t) => 64 * (t.bb ?? 1))
const STRIP_OVERLAP = 10
const stripCentres = STRIP_W.map((w, i) => STRIP_W.slice(0, i).reduce((x, prev) => x + prev - STRIP_OVERLAP, 0) + w / 2)

/** Tiles of one side, top to bottom: slot i of a side is where its i-th tile sits in the design. */
const sides = [-1, 1].map((dir) => tiles.filter((t) => Math.sign(t.dx) === dir).sort((a, b) => a.dy - b.dy))

// The "switch": every beat two neighbouring tiles on a side trade places, gliding into each other's slot (size, tilt
// and blur follow the slot they land in). The two sides run half a beat apart. perm[side][slot] = index of the tile in that slot.
export function ReleaseNotes() {
  const [ref, inView] = useInView<HTMLElement>(0.3)
  const [perm, setPerm] = useState(() => sides.map((s) => s.map((_, i) => i)))
  const [stripPerm, setStripPerm] = useState(() => strip.map((_, i) => i))

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return
    let beat = 0
    const id = window.setInterval(() => {
      beat += 1
      setPerm((prev) =>
        prev.map((slots, side) => {
          const next = [...slots]
          const i = (beat + side * 2) % (slots.length - 1)
          ;[next[i], next[i + 1]] = [next[i + 1], next[i]]
          return next
        }),
      )
      setStripPerm((prev) => {
        const next = [...prev]
        const i = beat % (next.length - 1)
        ;[next[i], next[i + 1]] = [next[i + 1], next[i]]
        return next
      })
    }, SWAP_MS)
    return () => window.clearInterval(id)
  }, [inView])

  const place = (t: Tile) => {
    const side = sides.findIndex((s) => s.includes(t))
    const own = sides[side].indexOf(t)
    const slot = sides[side][perm[side].indexOf(own)]
    return { slot, moved: slot !== t }
  }

  return (
    <section className="lp-rel" ref={ref}>
      <div className="lp-rel__tiles" aria-hidden="true">
        {tiles.map((t) => {
          const { slot } = place(t)
          const own = strip.indexOf(t)
          const sx = own < 0 ? 0 : stripCentres[stripPerm.indexOf(own)] - stripCentres[own]
          const style = {
            '--sx': `${sx}px`,
            '--tx': `${slot.dx - t.dx}px`,
            '--ty': `${slot.dy - t.dy}px`,
            '--k': SIZE[slot.size] / SIZE[t.size],
            '--tr': `${(slot.rot ?? 0) - (t.rot ?? 0)}deg`,
            '--dx': `${t.dx}px`,
            '--dy': `${t.dy}px`,
            '--dir': t.dx < 0 ? 1 : -1,
            '--rot': `${t.rot ?? 0}deg`,
            '--bb': t.bb ?? 1,
            '--af': t.af,
          } as CSSProperties
          return (
            <span
              key={t.key}
              className={`lp-rel__tile lp-rel__tile--${t.size} lp-rel__tile--${t.tone}${t.strip ? ' is-strip' : ''}${slot.size === 'a' ? ' is-soft' : ''}`}
              style={style}
            >
              <span className="lp-rel__bg" />
              <img className="lp-rel__art" src={t.art} alt="" loading="lazy" decoding="async" />
            </span>
          )
        })}
      </div>

      <div className="lp-rel__content">
        <h2 className="lp-rel__title">
          <span className="lp-rel__muted">Want to know what’s new?</span>
          <span>
            Release notes,<br className="lp-rel__br" /> straight to you.
          </span>
        </h2>
        <p className="lp-rel__sub">
          New components, patterns and fixes, the day they land. One short email per release, nothing else.
        </p>
        {/* TODO: no release-notes sign-up destination yet; points at the changelog page. */}
        <Link className="lp-pill" to={DOCS.changelog}>Get release notes</Link>
      </div>
    </section>
  )
}
