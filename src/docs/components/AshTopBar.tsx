import upload from '../../assets/dark-mode/app/upload.svg'
import wordmark from '../../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../../assets/matrstudio-wordmark-light.svg'
import { ThemedImg } from '../../components/ThemedImg'
import { AshIcon } from './AshIcon'
import { AshIconButton } from './AshIconButton'
import { AshSearchField } from './AshSearchField'
import './AshTopBar.css'

interface AshTopBarProps {
  /** Desktop: breadcrumb, search field, submit button, notifications, profile. Tablet: compact search. Mobile: menu, logo, search, notifications. */
  device?: 'desktop' | 'tablet' | 'mobile'
  breadcrumb?: string[]
  initials?: string
  unread?: boolean
  onMenu?: () => void
}

const WIDTH = { desktop: 1120, tablet: 880, mobile: 390 }

function Chevron() {
  return (
    <svg className="ash-topbar__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 6 4 4 4-4" />
    </svg>
  )
}

/** App top bar (Figma "Top Bar"). Drawn at real size; a parent can set --u to shrink it for a preview. */
export function AshTopBar({ device = 'desktop', breadcrumb = ['Learn', 'Home'], initials = 'AB', unread = true, onMenu }: AshTopBarProps) {
  const profile = (
    <button type="button" className="ash-topbar__profile" aria-label="Account menu">
      <span className="ash-topbar__avatar">{initials}</span>
      <Chevron />
    </button>
  )
  return (
    <header className={`ash ash-topbar ash-topbar--${device}`} style={{ width: `calc(${WIDTH[device]} * var(--u))` }}>
      {device === 'mobile' ? (
        <>
          <AshIconButton icon="menu" label="Open menu" onClick={onMenu} />
          <ThemedImg className="ash-topbar__logo" dark={wordmark} light={wordmarkLight} alt="Matr Studio" />
          <span className="ash-topbar__grow" />
          <AshSearchField variant="compact" />
          <AshIconButton icon="bell" label="Notifications" unread={unread} />
        </>
      ) : (
        <>
          <nav className="ash-topbar__crumbs" aria-label="Breadcrumb">
            {breadcrumb.map((c, i) => (
              <span key={c} className="ash-topbar__crumb">
                {i > 0 && <span className="ash-topbar__sep" aria-hidden="true">/</span>}
                <span aria-current={i === breadcrumb.length - 1 ? 'page' : undefined} className={i === breadcrumb.length - 1 ? 'is-current' : undefined}>
                  {c}
                </span>
              </span>
            ))}
          </nav>
          {device === 'desktop' ? (
            <>
              <div className="ash-topbar__search">
                <AshSearchField />
              </div>
              <button type="button" className="ash-topbar__submit">
                <AshIcon src={upload} size={20} />
                <span>Submit a resource</span>
              </button>
            </>
          ) : (
            <AshSearchField variant="compact" />
          )}
          <AshIconButton icon="bell" label="Notifications" unread={unread} />
          {profile}
        </>
      )}
    </header>
  )
}
