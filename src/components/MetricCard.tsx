import { useEffect, useState } from 'react'
import metricIcon from '../assets/icons/metric-icon.svg'
import trendingUp from '../assets/icons/trending-up.svg'
import metricIconLight from '../assets/icons/metric-icon-light.svg'
import trendingUpLight from '../assets/icons/trending-up-light.svg'
import { ThemedImg } from './ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import './MetricCard.css'

interface MetricCardProps {
  label: string
  value: string
  delta: string
  caption: string
}

const COUNT_DELAY_MS = 300
const COUNT_MS = 1100

/** Chart · Metric card — single KPI with a change badge. The value counts up when the card scrolls into view. */
export function MetricCard({ label, value, delta, caption }: MetricCardProps) {
  const [ref, inView] = useInView<HTMLElement>()
  const playing = inView && !prefersReducedMotion()
  const target = Number(value.replace(/,/g, ''))
  const countable = Number.isFinite(target)
  // "shown" is the number displayed while counting; null means "show the real value".
  const [shown, setShown] = useState<number | null>(null)

  useEffect(() => {
    if (!playing || !countable) return
    const start = performance.now() + COUNT_DELAY_MS
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / COUNT_MS))
      const eased = 1 - Math.pow(1 - p, 3)
      if (p >= 1) {
        setShown(null)
        return
      }
      setShown(Math.round(target * eased))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, countable, target])

  const counting = playing && shown !== null
  return (
    <article ref={ref} className={`metric${playing ? ' is-playing' : ''}`}>
      <div className="metric__top">
        <span className="metric__icon"><ThemedImg dark={metricIcon} light={metricIconLight} width={16} height={16} /></span>
        <p className="metric__label">{label}</p>
      </div>
      <div className="metric__row">
        {/* The real value always sizes the box (so nothing shifts); while counting it is hidden behind the animated number. */}
        <p className="metric__value">
          <span className={counting ? 'metric__final is-hidden' : 'metric__final'}>{value}</span>
          {counting && <span className="metric__count" aria-hidden="true">{shown}</span>}
        </p>
        <span className="metric__delta">
          <ThemedImg dark={trendingUp} light={trendingUpLight} width={12} height={12} />
          <span>{delta}</span>
        </span>
      </div>
      <p className="metric__caption">{caption}</p>
    </article>
  )
}
