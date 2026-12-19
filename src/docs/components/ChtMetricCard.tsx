import type { ReactNode } from 'react'
import { ChtListTodo, ChtMinus, ChtTrendingDown, ChtTrendingUp } from './ChtIcons'
import './ChtChart.css'

export type ChtTrend = 'up' | 'down' | 'neutral'

const DEFAULT_DELTA: Record<ChtTrend, string> = { up: '12%', down: '4%', neutral: '0%' }
const TREND_ICON = { up: ChtTrendingUp, down: ChtTrendingDown, neutral: ChtMinus }
const TREND_WORD = { up: 'Up', down: 'Down', neutral: 'No change' }

interface ChtMetricCardProps {
  /** The metric's name, shown next to the icon. */
  children: ReactNode
  value: string
  caption?: string
  trend?: ChtTrend
  /** Text of the change badge. Defaults to a sample percentage for the trend. */
  delta?: string
  /** Swap the leading icon. */
  icon?: ReactNode
}

/** A single KPI with a change badge. Used on the learner profile and the admin metrics dashboard. */
export function ChtMetricCard({ children, value, caption, trend = 'up', delta = DEFAULT_DELTA[trend], icon }: ChtMetricCardProps) {
  const TrendIcon = TREND_ICON[trend]
  return (
    <div className="cht-metric">
      <div className="cht-metric__top">
        <span className="cht-metric__icon">{icon ?? <ChtListTodo />}</span>
        <span className="cht-metric__label">{children}</span>
      </div>
      <div className="cht-metric__row">
        <span className="cht-metric__value">{value}</span>
        <span className={`cht-delta cht-delta--${trend}`} aria-label={`${TREND_WORD[trend]} ${delta}`}>
          <TrendIcon />
          <span className="cht-delta__label">{delta}</span>
        </span>
      </div>
      {caption && <span className="cht-metric__caption">{caption}</span>}
    </div>
  )
}
