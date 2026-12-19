import { useState } from 'react'
import { WaitlistForm } from '../components/WaitlistForm'
import { WorkspaceTabs } from '../components/WorkspaceTabs'
import { LineChartCard } from '../components/LineChartCard'
import { MetricCard } from '../components/MetricCard'
import './Showcase.css'

const products = ['Patterns & Templates', 'Components & Charts', 'Tokens, Icons & Brand']

export function Showcase() {
  const [active, setActive] = useState(products[0])
  return (
    <section className="showcase">
      <div className="showcase__stage">
        <div className="showcase__left"><WaitlistForm /></div>
        <div className="showcase__right">
          <WorkspaceTabs />
          <LineChartCard />
          <div className="showcase__metrics">
            <MetricCard label="Lessons completed" value="128" delta="12%" caption="vs previous 7 days" />
            <MetricCard label="Resources saved" value="512" delta="12%" caption="in your workspace" />
          </div>
        </div>
        <div className="showcase__fade" />
      </div>
      <div className="showcase__tabs" role="tablist">
        {products.map((p) => (
          <button
            key={p}
            role="tab"
            aria-selected={active === p}
            className={`product-tab${active === p ? ' is-active' : ''}`}
            onClick={() => setActive(p)}
          >
            {p}
            <span className="product-tab__ver">V0.5</span>
          </button>
        ))}
      </div>
    </section>
  )
}
