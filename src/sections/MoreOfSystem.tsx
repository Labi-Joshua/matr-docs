import { useThemed } from '../theme'
import { ThemedImg } from '../components/ThemedImg'
import { useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useInView, prefersReducedMotion } from '../hooks/useInView'
import { Button } from '../components/Button'
import figma from '../assets/more/figma.svg'
import figmaLight from '../assets/more/figma-light.svg'
import avatar1 from '../assets/more/avatar-1.webp'
import avatar2 from '../assets/more/avatar-2.webp'
import avatar3 from '../assets/more/avatar-3.webp'
import avatar4 from '../assets/more/avatar-4.webp'
import metricIcon from '../assets/more/metric-icon.svg'
import metricIconLight from '../assets/more/metric-icon-light.svg'
import trendingUp from '../assets/more/trending-up.svg'
import trendingUpLight from '../assets/more/trending-up-light.svg'
import box from '../assets/more/box.svg'
import x from '../assets/more/x.svg'
import xLight from '../assets/more/x-light.svg'
import placeholderArt from '../assets/more/placeholder-art.svg'
import placeholderArtLight from '../assets/more/placeholder-art-light.svg'
import star from '../assets/more/star.svg'
import starLight from '../assets/more/star-light.svg'
import bookOpen from '../assets/more/book-open.svg'
import bookOpenLight from '../assets/more/book-open-light.svg'
import clock from '../assets/more/clock.svg'
import clockLight from '../assets/more/clock-light.svg'
import cover from '../assets/more/cover.webp'
import './MoreOfSystem.css'
import './MoreOfSystem.motion.css'
import { DOCS, FIGMA_FILE_URL } from '../docs/paths'
import { Link } from '../components/Link'

/** One component tile. `index` staggers its in-view animation; `is-playing` is on while the tile is on screen. */
function Tile({ index, to, label, children }: { index: number; to: string; label: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  return (
    <div ref={ref} className={`more__tile${inView ? ' is-playing' : ''}`} style={{ '--i': index } as CSSProperties}>
      <Link to={to} className="more__link" aria-label={label}>
        <div className="more__preview">{children}</div>
      </Link>
    </div>
  )
}

/** Counts up to `to` when its tile scrolls into view; always rests on the final value. */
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
  return <span ref={ref} className="mmetric__value">{value}</span>
}

function Badge({ tone, children }: { tone: 'green' | 'amber' | 'primary'; children: ReactNode }) {
  return (
    <span className={`mbadge mbadge--${tone}`}>
      <i className="mbadge__dot" />
      {children}
    </span>
  )
}

export function MoreOfSystem() {
  const figmaSrc = useThemed(figma, figmaLight)
  return (
    <section className="more">
      <div className="more__inner container">
        <div className="more__header">
          <div className="more__heading">
            <h2 className="more__title">Every component, yours to use, remix and ship</h2>
            <p className="more__sub">
              From colour tokens to avatars, dialogs to tables, every piece is built with structure, flexibility and
              real Matr Studio screens in mind.
            </p>
          </div>
          <Button variant="secondary" size="sm" className="btn--44" href={FIGMA_FILE_URL} icon={figmaSrc}>Preview on Figma</Button>
        </div>

        <div className="more__grid">
          <Tile index={0} to={DOCS.button} label="Button docs">
            <div className="more__row">
              <span className="mbtn mbtn--strong">Strong</span>
              <span className="mbtn mbtn--soft">Soft</span>
            </div>
          </Tile>

          <Tile index={1} to={DOCS.badge} label="Badge docs">
            <div className="more__row more__row--badges">
              <Badge tone="green">Beginner</Badge>
              <Badge tone="amber">In review</Badge>
              <Badge tone="primary">New</Badge>
            </div>
          </Tile>

          <Tile index={2} to={DOCS.avatar} label="Avatar docs">
            <div className="mavatars">
              {[avatar1, avatar2, avatar3, avatar4].map((src, i) => (
                <img loading="lazy" decoding="async" key={i} className="mavatars__item" style={{ '--k': i } as CSSProperties} src={src} alt="" />
              ))}
              <span className="mavatars__item mavatars__more" style={{ '--k': 4 } as CSSProperties}>+9</span>
            </div>
          </Tile>

          <Tile index={3} to={DOCS.charts} label="Charts docs">
            <div className="mmetric">
              <div className="mmetric__top">
                <span className="mmetric__icon"><ThemedImg dark={metricIcon} light={metricIconLight} alt="" width={12} height={12} /></span>
                <span className="mmetric__label">Lessons completed</span>
              </div>
              <div className="mmetric__value-row">
                <CountUp to={128} />
                <span className="mmetric__delta">
                  <ThemedImg dark={trendingUp} light={trendingUpLight} alt="" width={9} height={9} />
                  12%
                </span>
              </div>
              <span className="mmetric__note">vs previous 7 days</span>
            </div>
          </Tile>

          <Tile index={4} to={DOCS.alert} label="Alert docs">
            <div className="malert">
              <img loading="lazy" decoding="async" className="malert__icon" src={box} alt="" width={8} height={8} />
              <div className="malert__body">
                <p className="malert__title">Alert Message</p>
                <p>Insert your alert description here</p>
                <p className="malert__links">
                  <span>Button Label</span>
                  <i />
                  <span>Button Label</span>
                </p>
              </div>
              <span className="malert__link">Button Label</span>
              <ThemedImg className="malert__close" dark={x} light={xLight} alt="" width={6} height={6} />
            </div>
          </Tile>

          <Tile index={5} to={DOCS.switch} label="Switch docs">
            <div className="mswitch">
              <span className="mswitch__track"><i /></span>
              <span className="mswitch__label">Label</span>
            </div>
          </Tile>

          <Tile index={6} to={DOCS.emptyState} label="Empty State docs">
            <div className="mempty">
              <ThemedImg dark={placeholderArt} light={placeholderArtLight} alt="" width={131} height={57} />
              <p className="mempty__title">No Data Yet</p>
              <p className="mempty__text">You don’t have any projects yet. Create your first one to get started</p>
              <span className="mempty__btn">Create Project</span>
            </div>
          </Tile>

          <Tile index={7} to={DOCS.learningPaths} label="Path Card docs">
            <div className="mpath">
              <div className="mpath__cover">
                <img loading="lazy" decoding="async" src={cover} alt="" />
                <span className="mpath__star"><ThemedImg dark={star} light={starLight} alt="" width={6} height={6} /></span>
                <span className="mpath__bar"><i /></span>
              </div>
              <div className="mpath__body">
                <div className="mpath__badges">
                  <span className="mpath__badge mpath__badge--green">Beginner</span>
                  <span className="mpath__badge mpath__badge--primary">● Lesson 3 of 12 · 25%</span>
                </div>
                <p className="mpath__title">UI/UX Design Foundations</p>
                <p className="mpath__text">Go from layout basics to a tested prototype using free videos and articles.</p>
                <p className="mpath__meta">
                  <span><ThemedImg dark={bookOpen} light={bookOpenLight} alt="" width={5} height={5} /> 12 lessons</span>
                  <span><ThemedImg dark={clock} light={clockLight} alt="" width={5} height={5} /> 8 hrs</span>
                </p>
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  )
}
