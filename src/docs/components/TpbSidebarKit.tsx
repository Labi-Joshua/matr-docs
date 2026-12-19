import { useState } from 'react'
import type { ReactNode } from 'react'
import './TpbSidebarKit.css'

/** Sidebar building blocks (Figma "Sidebar / Header, Menu Items, Menu Header, Utility Cards, Footer"). */

const s = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
const glyphs = {
  box: <svg {...s}><path d="m8 1.8 5.2 3v6.4L8 14.2l-5.2-3V4.8z" /><path d="M2.8 4.8 8 7.8l5.2-3M8 7.8v6.4" /></svg>,
  home: <svg {...s}><path d="M2.5 7 8 2.5 13.5 7v6a.8.8 0 0 1-.8.8H3.3a.8.8 0 0 1-.8-.8z" /></svg>,
  search: <svg {...s}><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>,
  chart: <svg {...s}><path d="M3 13.5V8M8 13.5V3M13 13.5V6" /></svg>,
  gear: <svg {...s}><circle cx="8" cy="8" r="2" /><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" /></svg>,
  doc: <svg {...s}><path d="M4 1.8h5l3 3v9.4H4z" /><path d="M9 1.8v3h3" /></svg>,
  help: <svg {...s}><circle cx="8" cy="8" r="6" /><path d="M6.3 6.2a1.8 1.8 0 1 1 2.5 1.7c-.5.3-.8.6-.8 1.2M8 11.3v.1" /></svg>,
  dots: <svg {...s}><circle cx="3.5" cy="8" r=".6" fill="currentColor" /><circle cx="8" cy="8" r=".6" fill="currentColor" /><circle cx="12.5" cy="8" r=".6" fill="currentColor" /></svg>,
  plus: <svg {...s}><path d="M8 3.5v9M3.5 8h9" /></svg>,
  down: <svg {...s}><path d="m4 6 4 4 4-4" /></svg>,
  right: <svg {...s}><path d="m6 4 4 4-4 4" /></svg>,
  updown: <svg {...s}><path d="m5 6.2 3-3 3 3M5 9.8l3 3 3-3" /></svg>,
  close: <svg {...s}><path d="m4 4 8 8M12 4 4 12" /></svg>,
  mic: <svg {...s}><rect x="6" y="2" width="4" height="7" rx="2" /><path d="M3.8 7.5a4.2 4.2 0 0 0 8.4 0M8 11.7V14" /></svg>,
  headset: <svg {...s}><path d="M3 9V8a5 5 0 0 1 10 0v1" /><rect x="2.5" y="9" width="2.5" height="4" rx="1" /><rect x="11" y="9" width="2.5" height="4" rx="1" /></svg>,
  panel: <svg {...s}><rect x="2" y="3" width="12" height="10" rx="2" /><path d="M6 3v10" /></svg>,
  bell: <svg {...s}><path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3z" /><path d="M6.8 14a1.3 1.3 0 0 0 2.4 0" /></svg>,
  bolt: <svg {...s}><path d="M8.8 1.8 3.5 9h4l-.8 5.2L12.5 7h-4z" /></svg>,
}

/** A 16px line icon by name. */
export function SbGlyph({ name }: { name: keyof typeof glyphs }) {
  return glyphs[name]
}

export const SbLogo = ({ size = 24 }: { size?: number }) => (
  <span className="sb-logo" style={{ width: size, height: size }} aria-hidden="true">
    <svg viewBox="0 0 24 24" width={size * 0.7} height={size * 0.7} fill="#fff">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="12" cy="6" rx="2.3" ry="3.4" transform={`rotate(${a} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="1.8" fill="#22a955" />
    </svg>
  </span>
)

export const SbAvatar = ({ size = 32 }: { size?: number }) => (
  <span className="sb-avatar" style={{ width: size, height: size }} aria-hidden="true">
    <svg viewBox="0 0 32 32" width={size} height={size}>
      <rect width="32" height="32" rx="8" fill="#f7a8b8" />
      <circle cx="16" cy="14" r="6" fill="#ffd9c7" />
      <path d="M9 13c0-5 3-7 7-7s7 2 7 7c-2-3-5-3.5-7-3.5S11 10 9 13z" fill="#6b3a2a" />
      <path d="M6 32c0-6 4-9 10-9s10 3 10 9z" fill="#e5483a" />
    </svg>
  </span>
)

/* ---------------------------------- Header ---------------------------------- */
export type SbHeaderVariant = 'email' | 'ellipsis' | 'plus' | 'status'
export function SidebarHeader({ variant = 'email', minimized = false }: { variant?: SbHeaderVariant; minimized?: boolean }) {
  if (minimized) return <div className="sb-header sb-header--min"><SbLogo size={28} /></div>
  return (
    <div className="sb-header">
      <SbLogo size={variant === 'ellipsis' || variant === 'plus' ? 24 : 32} />
      <div className="sb-header__text">
        <span className="sb-header__name">{variant === 'email' ? 'Matr Studio' : 'Matr Studio'}</span>
        {variant === 'email' && <span className="sb-sub">design@matrstudio.com</span>}
        {variant === 'status' && <span className="sb-sub"><i className="sb-dot" /> Pro plan</span>}
      </div>
      <span className="sb-trail">
        {variant === 'email' || variant === 'status' ? <SbGlyph name="down" /> : variant === 'ellipsis' ? <SbGlyph name="dots" /> : (<>{<SbGlyph name="updown" />}{<SbGlyph name="plus" />}</>)}
      </span>
    </div>
  )
}

/* ---------------------------------- Footer ---------------------------------- */
export type SbFooterVariant = 'voice' | 'email' | 'name' | 'status'
export function SidebarFooter({ variant = 'email', minimized = false }: { variant?: SbFooterVariant; minimized?: boolean }) {
  if (minimized) return <div className="sb-footer sb-footer--min"><SbAvatar size={28} /></div>
  return (
    <div className="sb-footer">
      <SbAvatar size={variant === 'name' ? 24 : 32} />
      <div className="sb-header__text">
        <span className="sb-header__name">Alex Simmons</span>
        {variant === 'email' && <span className="sb-sub">simmon@matrstudio.com</span>}
        {(variant === 'voice' || variant === 'status') && <span className="sb-sub"><i className="sb-dot" /> Online</span>}
      </div>
      <span className="sb-trail">{variant === 'voice' ? (<>{<SbGlyph name="mic" />}{<SbGlyph name="headset" />}{<SbGlyph name="gear" />}</>) : <SbGlyph name="dots" />}</span>
    </div>
  )
}

/* -------------------------------- Menu item --------------------------------- */
export type SbItemVariant = 'neutral' | 'accent' | 'strong'
export function SidebarMenuItem({
  label = 'Menu Item', icon = <SbGlyph name="box" />, badge, trail = true, lead = true, variant = 'neutral', active = false, minimized = false, onClick,
}: {
  label?: string; icon?: ReactNode; badge?: string; trail?: boolean; lead?: boolean; variant?: SbItemVariant; active?: boolean; minimized?: boolean; onClick?: () => void
}) {
  return (
    <button type="button" className={`sb-item sb-item--${variant}${active ? ' is-active' : ''}${minimized ? ' is-min' : ''}`} aria-current={active ? 'page' : undefined} aria-label={minimized ? label : undefined} onClick={onClick}>
      {lead && <span className="sb-item__icon">{icon}</span>}
      {!minimized && (
        <>
          <span className="sb-item__label">{label}</span>
          {badge && <span className="sb-badge">{badge}</span>}
          {trail && <span className="sb-trail">{<SbGlyph name="dots" />}</span>}
        </>
      )}
    </button>
  )
}

/* ------------------------------- Menu header -------------------------------- */
export function SidebarMenuHeader({
  label = 'Header', font = 'capitalized', open, onToggle, plus = true, chevron = true, ellipsis = true, lead = true, minimized = false,
}: {
  label?: string; font?: 'normal' | 'capitalized' | 'prominent'; open?: boolean; onToggle?: () => void
  plus?: boolean; chevron?: boolean; ellipsis?: boolean; lead?: boolean; minimized?: boolean
}) {
  if (minimized) return <hr className="sb-rule" />
  return (
    <button type="button" className={`sb-mh sb-mh--${font}`} aria-expanded={open} onClick={onToggle}>
      {lead && <span className="sb-mh__lead" style={{ transform: open === false ? 'none' : 'rotate(0deg)' }}>{<SbGlyph name="right" />}</span>}
      <span className="sb-mh__label">{font === 'prominent' ? label.toUpperCase() : label}</span>
      <span className="sb-trail">
        {ellipsis && <SbGlyph name="dots" />}
        {plus && <SbGlyph name="plus" />}
        {chevron && <SbGlyph name="down" />}
      </span>
    </button>
  )
}

/* ------------------------------- Utility cards ------------------------------ */
export function SidebarUtilityCard({ variant }: { variant: 'app' | 'credit' | 'discount' | 'copyright' }) {
  const [shown, setShown] = useState(true)
  if (variant === 'copyright') return <p className="sb-copy">Version 0.1.2, Matr Studio © 2026</p>
  if (variant === 'app')
    return shown ? (
      <div className="sb-card sb-card--row">
        <span className="sb-appstore" aria-hidden="true">A</span>
        <div className="sb-card__text">
          <span className="sb-header__name">Install mobile app</span>
          <a className="sb-card__link" href="#install" onClick={(e) => e.preventDefault()}>Install now</a>
        </div>
        <button type="button" className="sb-card__close" aria-label="Dismiss" onClick={() => setShown(false)}>{<SbGlyph name="close" />}</button>
      </div>
    ) : (
      <button type="button" className="sb-card__restore" onClick={() => setShown(true)}>Show install card</button>
    )
  if (variant === 'credit')
    return (
      <div className="sb-card sb-card--row">
        <div className="sb-card__text">
          <span className="sb-header__name">97 AI credits left</span>
          <span className="sb-sub">Invite peers to refill</span>
        </div>
        <span className="sb-ring" aria-hidden="true" />
      </div>
    )
  return (
    <div className="sb-card">
      <span className="sb-header__name">Get 20% off</span>
      <span className="sb-sub">Black Friday Sales ends Dec 1</span>
      <button type="button" className="sb-upgrade">Upgrade</button>
    </div>
  )
}

/* ----------------------------- Full sidebar layouts ------------------------- */
const analyticsGroups = [
  { title: '', items: ['Home', 'Search', 'Ask Analytics', 'Live Events'] },
  { title: 'Analytics', items: ['Dashboard', 'Product Analytics', 'Web Analytics'] },
  { title: 'Data', items: ['SQL Editor', 'Data Management'] },
  { title: 'Tools', items: ['AB Testing', 'App Logs', 'Error Tracking', 'Automation'] },
  { title: 'More', items: ['Settings', 'Documentation', 'Help and Support'] },
]
const iconNames = ['home', 'search', 'bolt', 'bell', 'chart', 'box', 'panel', 'doc', 'gear', 'help'] as const

export function SidebarAnalytics({ minimized }: { minimized: boolean }) {
  const [active, setActive] = useState('Home')
  const [closed, setClosed] = useState<string[]>([])
  const offsets = analyticsGroups.map((_, gi) => analyticsGroups.slice(0, gi).reduce((a, g) => a + g.items.length, 0))
  return (
    <aside className={`sb-panel${minimized ? ' is-min' : ''}`} aria-label="Acme Analytics sidebar">
      <SidebarHeader variant="email" minimized={minimized} />
      <div className="sb-panel__scroll">
        {analyticsGroups.map((g, gi) => (
          <div key={g.title || 'main'} className="sb-group">
            {g.title && <SidebarMenuHeader label={g.title} minimized={minimized} open={!closed.includes(g.title)} plus={false} ellipsis={false} chevron lead={false} onToggle={() => setClosed((c) => (c.includes(g.title) ? c.filter((t) => t !== g.title) : [...c, g.title]))} />}
            {!closed.includes(g.title) && g.items.map((it, ii) => (
              <SidebarMenuItem key={it} label={it} icon={<SbGlyph name={iconNames[(offsets[gi] + ii) % iconNames.length]} />} trail={false} active={active === it} minimized={minimized} onClick={() => setActive(it)} />
            ))}
          </div>
        ))}
      </div>
      {!minimized && <SidebarUtilityCard variant="credit" />}
    </aside>
  )
}

export function SidebarCalendar({ minimized }: { minimized: boolean }) {
  const [mine, setMine] = useState<Record<string, boolean>>({ Work: true, Personal: true, Clients: false, Tasks: false })
  const days = Array.from({ length: 28 }, (_, i) => i + 1)
  return (
    <aside className={`sb-panel${minimized ? ' is-min' : ''}`} aria-label="Acme Calendar sidebar">
      <SidebarHeader variant="email" minimized={minimized} />
      {minimized ? (
        <div className="sb-panel__scroll"><SidebarMenuItem label="Calendar" icon={<SbGlyph name="panel" />} minimized /><SidebarMenuItem label="New Event" icon={<SbGlyph name="plus" />} minimized /></div>
      ) : (
        <div className="sb-panel__scroll">
          <button type="button" className="sb-newevent">{<SbGlyph name="plus" />} New Event</button>
          <div className="sb-cal" role="group" aria-label="February 2026">
            <p className="sb-cal__title">Feb 2026</p>
            <div className="sb-cal__grid">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} className="sb-cal__dow">{d}</span>)}
              {days.map((d) => <span key={d} className={`sb-cal__day${d === 8 ? ' is-today' : ''}`}>{d}</span>)}
            </div>
          </div>
          <div className="sb-group">
            <SidebarMenuHeader label="My Calendar" plus={false} ellipsis={false} lead={false} />
            {Object.keys(mine).map((k) => (
              <label key={k} className="sb-check">
                <input type="checkbox" checked={mine[k]} onChange={() => setMine((m) => ({ ...m, [k]: !m[k] }))} /> {k}
              </label>
            ))}
          </div>
          <SidebarUtilityCard variant="copyright" />
        </div>
      )}
    </aside>
  )
}
