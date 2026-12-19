import { SbGlyph, SidebarAnalytics, SidebarCalendar } from './TpbSidebarKit'
import { TpbScreen } from './TpbScreen'

/** A full 1920×1024 app screen around a sidebar layout (Figma "Sidebar" · Analytics / Calendar, expanded or minimized). */
export function SidebarAppScreen({ layout, minimized, maxWidth }: { layout: 'analytics' | 'calendar'; minimized: boolean; maxWidth?: number }) {
  const analytics = layout === 'analytics'
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label={`${analytics ? 'Analytics' : 'Calendar'} sidebar layout, ${minimized ? 'minimized' : 'expanded'}`}>
      <div className="sb-app">
        {analytics ? <SidebarAnalytics minimized={minimized} /> : <SidebarCalendar minimized={minimized} />}
        <div className="sb-app__main">
          <div className="sb-app__bar"><SbGlyph name="panel" /> <span>Homepage</span></div>
          <div className="sb-app__body">
            <div>
              <h2>Homepage</h2>
              <p className="tps-sub">Get an overview of your workspace performance.</p>
            </div>
            <div className="sb-app__cards">{[0, 1, 2, 3].map((i) => <div key={i} className="sb-app__card" />)}</div>
            <div className="sb-app__block" style={{ height: 80 }} />
            <div className="sb-app__block" style={{ flex: 1 }} />
          </div>
        </div>
      </div>
    </TpbScreen>
  )
}
