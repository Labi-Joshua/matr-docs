import swatch1 from '../assets/chart/swatch-1.svg'
import swatch2 from '../assets/chart/swatch-2.svg'
import gridline from '../assets/chart/gridline.svg'
import line1 from '../assets/chart/line-1.svg'
import point1 from '../assets/chart/point-1.svg'
import line2 from '../assets/chart/line-2.svg'
import point2 from '../assets/chart/point-2.svg'
import gridlineLight from '../assets/chart/gridline-light.svg'
import point1Light from '../assets/chart/point-1-light.svg'
import point2Light from '../assets/chart/point-2-light.svg'
import { ThemedImg } from './ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import './LineChartCard.css'

// Positions come from the 480×220 plot in Figma.
const yAxis = [
  { value: '0', line: 190, left: 20, top: 182 },
  { value: '10', line: 145, left: 16, top: 137 },
  { value: '20', line: 100, left: 13, top: 92 },
  { value: '30', line: 55, left: 14, top: 47 },
  { value: '40', line: 10, left: 13, top: 2 },
]
const xLeft = [28, 90.43, 153.86, 217.29, 280.21, 343.64, 407.57, 470.5]
const xAxis = xLeft.map((left, i) => ({ label: `W${i + 1}`, left }))

function LegendItem({ swatch, label }: { swatch: string; label: string }) {
  return (
    <div className="chart-legend__item">
      <img src={swatch} alt="" width={8} height={8} />
      <span>{label}</span>
    </div>
  )
}

/** Chart · Weekly activity — line chart card with two series and a marked last point. */
export function LineChartCard() {
  const [ref, inView] = useInView<HTMLElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <figure ref={ref} className={`chart-card${playing ? ' is-playing' : ''}`}>
      <figcaption className="chart-card__header">
        <div className="chart-card__text">
          <p className="chart-card__title">Weekly activity</p>
          <p className="chart-card__sub">Lessons completed and resources saved</p>
        </div>
        <div className="chart-legend">
          <LegendItem swatch={swatch1} label="Lessons" />
          <LegendItem swatch={swatch2} label="Saves" />
        </div>
      </figcaption>
      <div className="chart-plot" role="img" aria-label="Line chart of lessons completed and resources saved over eight weeks, both trending up">
        {yAxis.map((y) => (
          <div key={y.value}>
            <ThemedImg className="chart-plot__grid" dark={gridline} light={gridlineLight} style={{ top: y.line }} />
            <span className="chart-plot__tick" style={{ left: y.left, top: y.top }}>{y.value}</span>
          </div>
        ))}
        {xAxis.map((x) => (
          <span key={x.label} className="chart-plot__tick" style={{ left: x.left, top: 198 }}>{x.label}</span>
        ))}
        <img className="chart-plot__line chart-plot__line--a" src={line1} alt="" style={{ left: 35, top: 31.5 }} />
        <ThemedImg className="chart-plot__point chart-plot__point--a" dark={point1} light={point1Light} style={{ left: 475, top: 27.5 }} />
        <img className="chart-plot__line chart-plot__line--b" src={line2} alt="" style={{ left: 35, top: 99 }} />
        <ThemedImg className="chart-plot__point chart-plot__point--b" dark={point2} light={point2Light} style={{ left: 475, top: 95 }} />
      </div>
    </figure>
  )
}
