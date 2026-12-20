import { useEffect, useState, type ReactNode } from 'react'
import { Link } from '../components/Link'
import { ThemedImg } from '../components/ThemedImg'
import { useThemed } from '../theme'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'
import avatar1 from '../assets/more/avatar-1.webp'
import avatar2 from '../assets/more/avatar-2.webp'
import avatar3 from '../assets/more/avatar-3.webp'
import avatar4 from '../assets/more/avatar-4.webp'
import metricIcon from '../assets/more/metric-icon.svg'
import metricIconLight from '../assets/more/metric-icon-light.svg'
import trendingUp from '../assets/more/trending-up.svg'
import trendingUpLight from '../assets/more/trending-up-light.svg'
import placeholderArt from '../assets/more/placeholder-art.svg'
import placeholderArtLight from '../assets/more/placeholder-art-light.svg'
import star from '../assets/more/star.svg'
import starLight from '../assets/more/star-light.svg'
import bookOpen from '../assets/more/book-open.svg'
import bookOpenLight from '../assets/more/book-open-light.svg'
import clock from '../assets/more/clock.svg'
import clockLight from '../assets/more/clock-light.svg'
import cover from '../assets/more/cover.webp'
import figma from '../assets/more/figma.svg'
import figmaLight from '../assets/more/figma-light.svg'
import './MoreOfSystem.css'

/** One component tile (Figma "Button", "Badge", ...): title, count line and a live-looking preview. Links to its docs page. */
function Tile({ to, title, sub, tall, top, children }: { to: string; title: string; sub: string; tall?: boolean; top?: boolean; children: ReactNode }) {
  return (
    <Link to={to} className={`lmore__tile${tall ? ' lmore__tile--tall' : ''}${top ? ' lmore__tile--top' : ''}`}>
      <span className="lmore__tile-head">
        <span className="lmore__tile-title">{title}</span>
        <span className="lmore__tile-sub">{sub}</span>
      </span>
      <span className="lmore__preview">{children}</span>
    </Link>
  )
}

/** Counts up to `to` once its tile is on screen; always rests on the real value (and is static for reduced motion). */
function CountUp({ to }: { to: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5)
  const [value, setValue] = useState(to)
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return
    let raf = 0
    const start = performance.now() + 250
    const tick = (now: number) => {
      const p = Math.min(Math.max((now - start) / 900, 0), 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      setValue(to)
    }
  }, [inView, to])
  return <span ref={ref}>{value}</span>
}

function Badge({ tone, dot = true, children }: { tone: 'green' | 'amber' | 'primary'; dot?: boolean; children: ReactNode }) {
  return (
    <span className={`lmore__badge lmore__badge--${tone}`}>
      {dot && <i className="lmore__badge-dot" />}
      <span className="lmore__badge-label">{children}</span>
    </span>
  )
}

/** Chart / Metric Card (340px). `countUp` animates the number when it scrolls into view; off, it is a still. */
export function MetricCard({ countUp = false }: { countUp?: boolean }) {
  return (
        <span className="lmore__metric">
          <span className="lmore__metric-top">
            <span className="lmore__metric-icon"><ThemedImg dark={metricIcon} light={metricIconLight} alt="" /></span>
            <span className="lmore__metric-label">Lessons completed</span>
          </span>
          <span className="lmore__metric-row">
            <span className="lmore__metric-value">{countUp ? <CountUp to={128} /> : 128}</span>
            <span className="lmore__delta">
              <ThemedImg dark={trendingUp} light={trendingUpLight} alt="" />
              <span>12%</span>
            </span>
          </span>
          <span className="lmore__metric-note">vs previous 7 days</span>
        </span>
  )
}

/** Path Card, in progress (300px). */
export function PathCard() {
  return (
        <span className="lmore__path">
          <span className="lmore__path-cover">
            <img src={cover} alt="" loading="lazy" decoding="async" />
          </span>
          <span className="lmore__path-star"><ThemedImg dark={star} light={starLight} alt="" /></span>
          <span className="lmore__path-bar"><i /></span>
          <span className="lmore__path-body">
            <span className="lmore__path-badges">
              <Badge tone="green" dot={false}>Beginner</Badge>
              <Badge tone="primary">Lesson 3 of 12 · 25%</Badge>
            </span>
            <span className="lmore__path-title">UI/UX Design Foundations</span>
            <span className="lmore__path-text">Go from layout basics to a tested prototype using free videos and articles.</span>
            <span className="lmore__path-meta">
              <span><ThemedImg dark={bookOpen} light={bookOpenLight} alt="" /> 12 lessons</span>
              <span><ThemedImg dark={clock} light={clockLight} alt="" /> 8 hrs</span>
            </span>
          </span>
        </span>
  )
}

export function MoreOfSystem() {
  const figmaSrc = useThemed(figma, figmaLight)
  return (
    <section className="lmore">
      <div className="lmore__inner">
        <h2 className="lmore__title">
          <span>Every component.</span> <span>Yours to use, remix and ship.</span>
        </h2>

        <div className="lmore__grid">
          <Tile top to={DOCS.button} title="Button" sub="576 variants · 4 styles · 6 sizes">
            <span className="lmore__buttons">
              <span className="lmore__btn lmore__btn--strong">Strong</span>
              <span className="lmore__btn lmore__btn--soft">Soft</span>
            </span>
          </Tile>

          <Tile top to={DOCS.badge} title="Badge" sub="228 variants · 18 colours">
            <span className="lmore__badges">
              <Badge tone="green">Beginner</Badge>
              <Badge tone="amber">In review</Badge>
              <Badge tone="primary">New</Badge>
            </span>
          </Tile>

          <Tile top to={DOCS.avatar} title="Avatar" sub="60 variants · 6 sizes">
            <span className="lmore__avatars">
              {[avatar1, avatar2, avatar3, avatar4].map((src, i) => (
                <img key={i} className="lmore__avatar" src={src} alt="" loading="lazy" decoding="async" />
              ))}
              <span className="lmore__avatar lmore__avatar--more">+9</span>
            </span>
          </Tile>

          <Tile tall to={DOCS.charts} title="Charts" sub="6 components · light and dark">
            <MetricCard countUp />
          </Tile>

          <Tile tall to={DOCS.emptyState} title="Empty State" sub="30 illustrated states">
            <span className="lmore__stage">
              <span className="lmore__empty">
                <ThemedImg className="lmore__empty-art" dark={placeholderArt} light={placeholderArtLight} alt="" />
                <span className="lmore__empty-copy">
                  <span className="lmore__empty-title">No Data Yet</span>
                  <span className="lmore__empty-text">You don’t have any projects yet. Create your first one to get started</span>
                </span>
                <span className="lmore__empty-btn">Create Project</span>
              </span>
            </span>
          </Tile>

          <Tile tall to={DOCS.learningPaths} title="Path Card" sub="Default, In progress, Completed">
            <PathCard />
          </Tile>
        </div>

        <Link to={FIGMA_FILE_URL} className="lmore__cta">
          <img src={figmaSrc} alt="" width={20} height={20} />
          <span>Get the Figma file</span>
        </Link>
      </div>
    </section>
  )
}
