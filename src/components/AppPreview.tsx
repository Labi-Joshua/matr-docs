import type { CSSProperties } from 'react'
import wordmarkDark from '../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../assets/matrstudio-wordmark-light.svg'
import cover from '../assets/patterns/cover.webp'
import resumeCover from '../assets/dark-mode/app/resume-cover.webp'
import chevron from '../assets/dark-mode/app/chevron.svg'
import chevronSm from '../assets/dark-mode/app/chevron-sm.svg'
import house from '../assets/dark-mode/app/house.svg'
import pathsIcon from '../assets/dark-mode/app/paths.svg'
import library from '../assets/dark-mode/app/library.svg'
import saved from '../assets/dark-mode/app/saved.svg'
import layoutTemplate from '../assets/dark-mode/app/layout-template.svg'
import brand from '../assets/dark-mode/app/brand.svg'
import designSystems from '../assets/dark-mode/app/design-systems.svg'
import starBadge from '../assets/dark-mode/app/star-badge.svg'
import help from '../assets/dark-mode/app/help.svg'
import settings from '../assets/dark-mode/app/settings.svg'
import signOut from '../assets/dark-mode/app/sign-out.svg'
import search from '../assets/dark-mode/app/search.svg'
import upload from '../assets/dark-mode/app/upload.svg'
import circlePlay from '../assets/dark-mode/app/circle-play.svg'
import arrowRight from '../assets/dark-mode/app/arrow-right.svg'
import star from '../assets/dark-mode/app/star.svg'
import bookOpen from '../assets/dark-mode/app/book-open.svg'
import clock from '../assets/dark-mode/app/clock.svg'
import circleCheck from '../assets/dark-mode/app/circle-check.svg'
import './AppPreview.css'

/** Design size of the preview in Figma (px). The slider scales it to fit with a CSS transform. */
export const APP_PREVIEW_WIDTH = 1001.39
export const APP_PREVIEW_HEIGHT = 594.44

/** Icon drawn from an SVG shape via CSS mask, so it takes the current text colour (and therefore the theme). */
function Icon({ src, size, className = '' }: { src: string; size: number; className?: string }) {
  return (
    <span
      className={`ap-icon ${className}`}
      style={{ '--m': `url("${src}")`, width: size, height: size } as CSSProperties}
    />
  )
}

function Ring({ value }: { value: 0 | 10 | 25 }) {
  return (
    <svg className="ap-ring" width="12.5" height="12.5" viewBox="0 0 12.5 12.5" fill="none">
      <path
        d="M12.5 6.25C12.5 9.70178 9.70178 12.5 6.25 12.5C2.79822 12.5 0 9.70178 0 6.25C0 2.79822 2.79822 0 6.25 0C9.70178 0 12.5 2.79822 12.5 6.25ZM2 6.25C2 8.59721 3.90279 10.5 6.25 10.5C8.59721 10.5 10.5 8.59721 10.5 6.25C10.5 3.90279 8.59721 2 6.25 2C3.90279 2 2 3.90279 2 6.25Z"
        fill="var(--bg-fill2)"
      />
      {value === 25 && (
        <path
          d="M6.25 0C7.07076 -3.58766e-08 7.88349 0.161661 8.64177 0.475753C9.40006 0.789845 10.0891 1.25022 10.6694 1.83058C11.2498 2.41095 11.7102 3.09994 12.0242 3.85823C12.3383 4.61651 12.5 5.42924 12.5 6.25H10.5C10.5 5.69188 10.3901 5.13923 10.1765 4.6236C9.96291 4.10796 9.64985 3.63945 9.2552 3.2448C8.86055 2.85015 8.39204 2.53709 7.8764 2.32351C7.36077 2.10993 6.80812 2 6.25 2L6.25 0Z"
          fill="var(--primary-key)"
        />
      )}
      {value === 10 && (
        <path
          d="M6.25 0C7.56987 -5.76934e-08 8.85586 0.417843 9.92366 1.19364L8.74809 2.81168C8.02199 2.28413 7.14751 2 6.25 2L6.25 0Z"
          fill="var(--primary-key)"
        />
      )}
    </svg>
  )
}

function GroupHeader({ children }: { children: string }) {
  return (
    <div className="ap-group">
      <span>{children}</span>
      <Icon src={chevron} size={11.111} />
    </div>
  )
}

function NavItem({ icon, label, count, active }: { icon: string; label: string; count?: string; active?: boolean }) {
  return (
    <div className={`ap-nav${active ? ' ap-nav--active' : ''}`}>
      <Icon src={icon} size={13.889} />
      <span className="ap-nav__label">{label}</span>
      {count && <span className="ap-count">{count}</span>}
    </div>
  )
}

function PathNavItem({
  icon, title, sub, ring, starred,
}: { icon: string; title: string; sub: string; ring: 0 | 10 | 25; starred?: boolean }) {
  return (
    <div className="ap-pnav">
      <span className="ap-pnav__lead">
        <Icon src={icon} size={13.889} />
        {starred && (
          <span className="ap-pnav__star">
            <Icon src={starBadge} size={6.944} />
          </span>
        )}
      </span>
      <span className="ap-pnav__text">
        <span className="ap-pnav__title">{title}</span>
        <span className="ap-pnav__sub">{sub}</span>
      </span>
      <Ring value={ring} />
    </div>
  )
}

function Sidebar() {
  return (
    <div className="ap-sidebar">
      <div className="ap-logo">
        <img className="ap-logo__dark" src={wordmarkDark} alt="" width={87.878} height={13.889} />
        <img className="ap-logo__light" src={wordmarkLight} alt="" width={87.878} height={13.889} />
      </div>
      <div className="ap-gap ap-gap--16" />
      <div className="ap-list">
        <GroupHeader>LEARN</GroupHeader>
        <NavItem icon={house} label="Home" active />
        <NavItem icon={pathsIcon} label="Paths" count="3" />
        <NavItem icon={library} label="Library" />
        <NavItem icon={saved} label="Saved" count="12" />
      </div>
      <div className="ap-gap ap-gap--14" />
      <div className="ap-list">
        <GroupHeader>YOUR PATHS</GroupHeader>
        <div className="ap-list">
          <PathNavItem icon={layoutTemplate} title="UI/UX Foundations" sub="Lesson 3 of 12 · 25%" ring={25} starred />
          <PathNavItem icon={brand} title="Brand Identity Basics" sub="Not started · 8 lessons" ring={0} starred />
          <PathNavItem icon={designSystems} title="Design Systems 101" sub="Lesson 2 of 11 · 10%" ring={10} />
        </div>
      </div>
      <div className="ap-grow" />
      <div className="ap-list">
        <GroupHeader>SUPPORT</GroupHeader>
        <div className="ap-support">
          <NavItem icon={help} label="Help centre" />
          <NavItem icon={settings} label="Settings" />
          <div className="ap-theme">
            <div className="ap-theme__switch">
              <span className="ap-theme__seg ap-theme__seg--on">Dark</span>
              <span className="ap-theme__seg">Light</span>
              <span className="ap-theme__seg">System</span>
            </div>
          </div>
          <div className="ap-divider" />
          <NavItem icon={signOut} label="Sign out" />
        </div>
      </div>
    </div>
  )
}

function TopBar() {
  return (
    <div className="ap-topbar">
      <div className="ap-crumb">
        <span className="ap-crumb__a">Learn</span>
        <span className="ap-crumb__sep">/</span>
        <span className="ap-crumb__b">Home</span>
      </div>
      <div className="ap-search">
        <Icon src={search} size={12.5} />
        <span className="ap-search__text">Search paths and resources</span>
        <span className="ap-search__key">⌘K</span>
      </div>
      <div className="ap-btn ap-btn--outline">
        <Icon src={upload} size={13.889} />
        <span>Submit a resource</span>
      </div>
      <div className="ap-bell">
        <svg width="27.778" height="27.778" viewBox="0 0 27.7778 27.7778" fill="none">
          <rect x="0.347222" y="0.347222" width="27.0833" height="27.0833" rx="6.59722" fill="var(--bg-base)" stroke="var(--border-soft)" strokeWidth="0.694444" />
          <path
            d="M12.8865 19.0972C12.9881 19.2732 13.1342 19.4193 13.3102 19.5208C13.4861 19.6224 13.6857 19.6759 13.8889 19.6759C14.092 19.6759 14.2916 19.6224 14.4675 19.5208C14.6435 19.4193 14.7896 19.2732 14.8912 19.0972M8.83218 15.8137C8.75658 15.8965 8.70669 15.9996 8.68857 16.1103C8.67046 16.2209 8.68491 16.3345 8.73015 16.4372C8.7754 16.5398 8.8495 16.6271 8.94344 16.6884C9.03737 16.7496 9.14709 16.7823 9.25926 16.7824H18.5185C18.6307 16.7824 18.7404 16.7499 18.8344 16.6887C18.9284 16.6275 19.0026 16.5404 19.048 16.4378C19.0933 16.3352 19.1079 16.2217 19.09 16.111C19.072 16.0003 19.0222 15.8972 18.9468 15.8142C18.1771 15.0208 17.3611 14.1777 17.3611 11.5741C17.3611 10.6532 16.9953 9.77001 16.3441 9.11884C15.693 8.46767 14.8098 8.10185 13.8889 8.10185C12.968 8.10185 12.0848 8.46767 11.4337 9.11884C10.7825 9.77001 10.4167 10.6532 10.4167 11.5741C10.4167 14.1777 9.60012 15.0208 8.83218 15.8137Z"
            stroke="var(--text-secondary)"
            strokeWidth="1.04167"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="21.5278" cy="7.63889" r="3.29861" fill="var(--primary-key)" stroke="var(--bg-base)" strokeWidth="1.04167" />
        </svg>
      </div>
      <div className="ap-profile">
        <span className="ap-avatar">AB</span>
        <Icon src={chevronSm} size={11.111} />
      </div>
    </div>
  )
}

function ResumeCard() {
  return (
    <div className="ap-resume">
      <img className="ap-resume__cover" src={resumeCover} alt="" width={222.222} height={125} />
      <div className="ap-resume__body">
        <span className="ap-resume__eyebrow">CONTINUE LEARNING</span>
        <span className="ap-resume__title">Product Design Essentials</span>
        <div className="ap-resume__next">
          <Icon src={circlePlay} size={11.111} />
          <span>Next: Lesson 5 · Mapping user flows · Video · 15 min</span>
        </div>
        <div className="ap-resume__progress">
          <div className="ap-bar"><div className="ap-bar__value" style={{ width: '40%' }} /></div>
          <span className="ap-resume__meta">4 of 10 lessons done · 40% · Last active 3 days ago</span>
        </div>
        <div className="ap-resume__actions">
          <div className="ap-btn ap-btn--primary">
            <span>Continue lesson 5</span>
            <Icon src={arrowRight} size={13.889} />
          </div>
          <div className="ap-btn ap-btn--outline"><span>View path</span></div>
        </div>
      </div>
    </div>
  )
}

function PathCard({ title, completed, progress }: { title: string; completed?: boolean; progress?: number }) {
  return (
    <div className="ap-card">
      <img className="ap-card__cover" src={cover} alt="" width={236} height={125} />
      <div className="ap-card__star"><Icon src={star} size={12.5} /></div>
      <div className="ap-card__body">
        <div className="ap-card__badges">
          <span className="ap-badge ap-badge--green">Beginner</span>
          {completed && (
            <span className="ap-badge ap-badge--emerald">
              <Icon src={circleCheck} size={9.722} />
              Completed
            </span>
          )}
          {progress === 25 && (
            <span className="ap-badge ap-badge--primary">
              <i className="ap-badge__dot" />
              Lesson 3 of 12 · 25%
            </span>
          )}
        </div>
        <span className="ap-card__title">{title}</span>
        <span className="ap-card__desc">Go from layout basics to a tested prototype using free videos and articles.</span>
        <div className="ap-card__meta">
          <span><Icon src={bookOpen} size={9.722} />12 lessons</span>
          <span><Icon src={clock} size={9.722} />8 hrs</span>
        </div>
      </div>
      {(completed || progress) && (
        <div className="ap-card__bar">
          <div className={`ap-card__bar-value${completed ? ' is-done' : ''}`} style={{ width: completed ? '100%' : `${progress}%` }} />
        </div>
      )}
    </div>
  )
}

/**
 * The Matr Studio learner app, rebuilt from the Figma "App preview" frames. It only reads theme tokens, so wrapping it in
 * <div data-theme="light"> or <div data-theme="dark"> themes it independently of the page. Decorative (aria-hidden).
 */
export function AppPreview() {
  return (
    <div className="ap" aria-hidden="true">
      <div className="ap-chrome">
        <i /><i /><i />
      </div>
      <div className="ap-app">
        <Sidebar />
        <div className="ap-main">
          <TopBar />
          <div className="ap-body">
            <ResumeCard />
            <div className="ap-paths">
              <PathCard title="UI/UX Design Foundations" progress={25} />
              <PathCard title="Brand Identity Basics" />
              <PathCard title="Design Systems 101" completed />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
