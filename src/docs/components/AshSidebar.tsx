import { useState } from 'react'
import brand from '../../assets/dark-mode/app/brand.svg'
import chevron from '../../assets/dark-mode/app/chevron.svg'
import designSystems from '../../assets/dark-mode/app/design-systems.svg'
import house from '../../assets/dark-mode/app/house.svg'
import layoutTemplate from '../../assets/dark-mode/app/layout-template.svg'
import library from '../../assets/dark-mode/app/library.svg'
import paths from '../../assets/dark-mode/app/paths.svg'
import saved from '../../assets/dark-mode/app/saved.svg'
import monogramDark from '../../assets/docs/foundations/logo/monogram-dark.svg'
import monogramLight from '../../assets/docs/foundations/logo/monogram-light.svg'
import wordmark from '../../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../../assets/matrstudio-wordmark-light.svg'
import { ThemedImg } from '../../components/ThemedImg'
import { AshIcon } from './AshIcon'
import { AshNavItem } from './AshNavItem'
import { AshPathNavItem } from './AshPathNavItem'
import { AshSupportCard } from './AshSupportCard'
import type { AshThemeValue } from './ashTheme'
import './AshSidebar.css'

export type AshSidebarVariant = 'expanded' | 'rail' | 'drawer' | 'drawer-profile'

interface AshSidebarProps {
  /** Expanded (desktop ≥1280), Rail (tablet 768–1279), Drawer (phone menu) or Drawer profile (the menu after tapping the profile card). */
  variant?: AshSidebarVariant
  /** Show the "Your paths" list. */
  pathsList?: boolean
  /** Show the empty "no paths" card instead of the list. */
  noPathsCard?: boolean
  theme?: AshThemeValue
  onThemeChange?: (value: AshThemeValue) => void
  onClose?: () => void
  onOpenProfile?: () => void
  onBack?: () => void
}

const NAV = [
  { id: 'home', label: 'Home', icon: house },
  { id: 'paths', label: 'Paths', icon: paths, count: 3 },
  { id: 'library', label: 'Library', icon: library },
  { id: 'saved', label: 'Saved', icon: saved, count: 12 },
]

const PATHS = [
  { label: 'UI/UX Foundations', meta: 'Lesson 3 of 12 · 25%', icon: layoutTemplate, starred: true, status: 'in-progress', progress: 25 },
  { label: 'Brand Identity Basics', meta: 'Not started · 8 lessons', icon: brand, starred: true, status: 'not-started', progress: 0 },
  { label: 'Design Systems 101', meta: 'Lesson 2 of 11 · 10%', icon: designSystems, starred: false, status: 'in-progress', progress: 10 },
] as const

function GroupHeader({ title, open, onToggle, id }: { title: string; open: boolean; onToggle: () => void; id: string }) {
  return (
    <button type="button" className="ash-sb__group" aria-expanded={open} aria-controls={id} onClick={onToggle}>
      <span>{title}</span>
      <AshIcon src={chevron} size={16} className={open ? '' : 'is-collapsed'} />
    </button>
  )
}

/** App navigation (Figma "Sidebar"): Expanded 320×960, Rail 88×768, Drawer and Drawer profile. Drawn at real size; set --u on a parent to shrink it. */
export function AshSidebar({
  variant = 'expanded',
  pathsList = true,
  noPathsCard = false,
  theme,
  onThemeChange,
  onClose,
  onOpenProfile,
  onBack,
}: AshSidebarProps) {
  const [active, setActive] = useState('home')
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const toggle = (k: string) => setClosed((c) => ({ ...c, [k]: !c[k] }))
  const logo = <ThemedImg className="ash-sb__wordmark" dark={wordmark} light={wordmarkLight} alt="Matr Studio" />

  if (variant === 'rail') {
    return (
      <aside className="ash ash-sb ash-sb--rail" aria-label="App navigation">
        <span className="ash-sb__glow" aria-hidden="true" />
        <div className="ash-sb__tile">
          <ThemedImg className="ash-sb__mono" dark={monogramDark} light={monogramLight} alt="Matr Studio" />
        </div>
        <div className="ash-sb__gap" />
        {NAV.map((n) => (
          <AshNavItem key={n.id} label={n.label} icon={n.icon} minimized active={active === n.id} onClick={() => setActive(n.id)} />
        ))}
        {pathsList && (
          <>
            <div className="ash-sb__rule" />
            {PATHS.map((p) => (
              <AshPathNavItem key={p.label} label={p.label} meta={p.meta} icon={p.icon} starred={p.starred} status={p.status} progress={p.progress} minimized />
            ))}
          </>
        )}
        <div className="ash-sb__grow" />
        <AshSupportCard minimized />
      </aside>
    )
  }

  if (variant === 'drawer-profile') {
    return (
      <aside className="ash ash-sb ash-sb--drawer" aria-label="Account">
        <span className="ash-sb__glow" aria-hidden="true" />
        <div className="ash-sb__logo">
          <button type="button" className="ash-sb__back" onClick={onBack}>
            <AshIcon src={chevron} size={16} className="is-back" />
            <span>Back</span>
          </button>
        </div>
        <div className="ash-sb__profile">
          <span className="ash-sb__avatar">AB</span>
          <span className="ash-sb__who">Your account</span>
        </div>
        <div className="ash-sb__grow" />
        <div className="ash-sb__section">
          <AshSupportCard theme={theme} onThemeChange={onThemeChange} />
        </div>
      </aside>
    )
  }

  // expanded and drawer share the same content; the drawer adds a close button and opens the profile on tap
  const drawer = variant === 'drawer'
  return (
    <aside className={`ash ash-sb${drawer ? ' ash-sb--drawer' : ''}`} aria-label="App navigation">
      <span className="ash-sb__glow" aria-hidden="true" />
      <div className="ash-sb__logo">
        {logo}
        {drawer && (
          <button type="button" className="ash-sb__close" aria-label="Close menu" onClick={onClose}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="m4 4 8 8M12 4l-8 8" />
            </svg>
          </button>
        )}
      </div>
      <div className="ash-sb__gap" />
      <div className="ash-sb__section">
        <GroupHeader id="ash-g-learn" title="LEARN" open={!closed.learn} onToggle={() => toggle('learn')} />
        <div id="ash-g-learn" className="ash-sb__items" hidden={closed.learn}>
          {NAV.map((n) => (
            <AshNavItem key={n.id} label={n.label} icon={n.icon} count={n.count} active={active === n.id} onClick={() => setActive(n.id)} />
          ))}
        </div>
      </div>
      {(pathsList || noPathsCard) && (
        <div className="ash-sb__section ash-sb__section--paths">
          <GroupHeader id="ash-g-paths" title="YOUR PATHS" open={!closed.paths} onToggle={() => toggle('paths')} />
          <div id="ash-g-paths" className="ash-sb__items" hidden={closed.paths}>
            {pathsList && !noPathsCard
              ? PATHS.map((p) => <AshPathNavItem key={p.label} label={p.label} meta={p.meta} icon={p.icon} starred={p.starred} status={p.status} progress={p.progress} />)
              : <div className="ash-sb__empty"><strong>No paths yet</strong><span>Star a path to pin it here.</span></div>}
          </div>
        </div>
      )}
      <div className="ash-sb__grow" />
      <div className="ash-sb__section">
        <GroupHeader id="ash-g-support" title="SUPPORT" open={!closed.support} onToggle={() => toggle('support')} />
        <div id="ash-g-support" className="ash-sb__items" hidden={closed.support}>
          <AshSupportCard theme={theme} onThemeChange={onThemeChange} />
        </div>
      </div>
      {drawer && onOpenProfile && (
        <button type="button" className="ash-sb__profilebtn" onClick={onOpenProfile}>
          <span className="ash-sb__avatar">AB</span>
          <span className="ash-sb__who">Your account</span>
        </button>
      )}
    </aside>
  )
}
