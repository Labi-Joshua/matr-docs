import { useId, useState } from 'react'
import { TpbMono, TpbWordmark } from './TpbParts'
import { TpbScreen } from './TpbScreen'
import { deviceSize } from './tpbData'
import type { TpbDevice } from './tpbData'

const sizes = ['1–10', '11–50', '51–200', '201–1,000', '1,000+']
const roles = ['Designer', 'Developer', 'Product manager', 'Founder', 'Other']
const sources = ['Search', 'Friend or colleague', 'Social media', 'Newsletter', 'Other']

const Chevron = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 7.5 5 5 5-5" />
  </svg>
)

function Text({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <div className="tps-field">
      <label className="tps-label" htmlFor={id}>{label}</label>
      <div className="tps-input"><input id={id} value={value} onChange={(e) => onChange(e.target.value)} /></div>
    </div>
  )
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  const id = useId()
  return (
    <div className="tps-field">
      <label className="tps-label" htmlFor={id}>{label}</label>
      <div className="tps-input">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="" />
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <span className="tps-eye" aria-hidden="true"><Chevron /></span>
      </div>
    </div>
  )
}

/** Step 1 form ("Personal Information"); Continue enables once every field is filled. */
function PersonalForm({ title, sub, compact }: { title: string; sub: string; compact?: boolean }) {
  const [f, setF] = useState({ first: '', last: '', company: '', size: '', role: '', source: '' })
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }))
  const done = Object.values(f).every(Boolean)
  const Row = compact ? 'div' : 'div'
  return (
    <form className="tps-stack tps-stack--24" onSubmit={(e) => e.preventDefault()}>
      <div className="tps-stack tps-center-text" style={{ gap: 8 }}>
        <h2 className="tps-title">{title}</h2>
        <p className="tps-sub">{sub}</p>
      </div>
      <div className="tps-stack tps-stack--16">
        <Row style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr', gap: 16 }}>
          <Text label="First Name" value={f.first} onChange={set('first')} />
          <Text label="Last Name" value={f.last} onChange={set('last')} />
        </Row>
        <Row style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr', gap: 16 }}>
          <Text label="Company" value={f.company} onChange={set('company')} />
          <Select label="Company Size" value={f.size} onChange={set('size')} options={sizes} />
        </Row>
        <Select label="What’s your role?" value={f.role} onChange={set('role')} options={roles} />
        <Select label="How did you hear about us ?" value={f.source} onChange={set('source')} options={sources} />
        <button type="submit" className="tps-btn tps-btn--primary" disabled={!done}>Continue</button>
      </div>
    </form>
  )
}

const Help = () => (
  <p className="tps-sub tps-center-text" style={{ position: 'absolute', left: 0, right: 0, bottom: 40 }}>
    Having trouble? Contact our team at support@matrstudio.com
  </p>
)

/** Dialog layout: the form sits in an elevated card over a black surface (Figma "Onboarding Flow" · Dialog, Step 1). */
export function OnboardingDialog({ maxWidth }: { maxWidth?: number }) {
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label="Onboarding, dialog layout, step 1">
      <div className="tps-center" style={{ background: 'var(--tps-backdrop)' }}>
        <div className="tps-top-left"><TpbWordmark /></div>
        <div style={{ width: 480, padding: 24, background: 'var(--bg-base)', border: '1px solid var(--border-soft)', borderRadius: 16 }}>
          <PersonalForm title="Personal Information" sub="Complete your profile with your basic information." />
        </div>
        <Help />
      </div>
    </TpbScreen>
  )
}

/** Image on right: form on the left half, artwork on the right (Figma "Onboarding Flow" · Image on right). */
export function OnboardingImageRight({ maxWidth }: { maxWidth?: number }) {
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label="Onboarding, image on right layout, step 1">
      <div className="tps-split" style={{ position: 'relative' }}>
        <div className="tps-center" style={{ position: 'relative' }}>
          <div className="tps-top-left"><TpbMono /></div>
          <p className="tps-sub" style={{ position: 'absolute', top: 24, right: 24 }}><button type="button" className="tps-link">Sign out</button></p>
          <div style={{ width: 480 }}>
            <PersonalForm title="Set up your profile" sub="Tell us a little about you so we can tailor your experience." />
          </div>
          <Help />
        </div>
        <div style={{ padding: 20 }}>
          <div className="tps-wave" aria-hidden="true" />
        </div>
      </div>
    </TpbScreen>
  )
}

/** Responsive section screen: the dialog layout per device. */
export function OnboardingResponsive({ device, maxWidth }: { device: TpbDevice; maxWidth?: number }) {
  const { width, height } = deviceSize[device]
  const mobile = device === 'mobile'
  return (
    <TpbScreen width={width} height={height} maxWidth={maxWidth} label={`Onboarding, ${device}`}>
      <div className="tps-center" style={{ background: 'var(--tps-backdrop)', padding: mobile ? 20 : 0 }}>
        <div className="tps-top-left"><TpbWordmark /></div>
        <div style={{ width: mobile ? '100%' : 480, padding: 24, background: 'var(--bg-base)', border: '1px solid var(--border-soft)', borderRadius: 16 }}>
          <PersonalForm title="Personal Information" sub="Complete your profile with your basic information." compact={mobile} />
        </div>
        <Help />
      </div>
    </TpbScreen>
  )
}
