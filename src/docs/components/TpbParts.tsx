import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemedImg } from '../../components/ThemedImg'
import wordmark from '../../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../../assets/matrstudio-wordmark-light.svg'
import { passwordRules } from './tpbData'
import './TpbScreen.css'

/** Small building blocks shared by the template screens (drawn at natural 1920px size, scaled by TpbScreen). */

export const TpbWordmark = ({ className = '' }: { className?: string }) => (
  <ThemedImg className={`tps-wordmark ${className}`} dark={wordmark} light={wordmarkLight} alt="matrstudio." />
)

export const TpbMono = () => (
  <span className="tps-mono" aria-label="Matr Studio">
    m<i>.</i>
  </span>
)

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const IconEye = ({ off = false }: { off?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" {...stroke}>
    <path d="M1.7 10s3-5.8 8.3-5.8S18.3 10 18.3 10s-3 5.8-8.3 5.8S1.7 10 1.7 10Z" />
    <circle cx="10" cy="10" r="2.5" />
    {off && <path d="M3 3l14 14" />}
  </svg>
)
export const IconCheckCircle = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="7" fill="currentColor" />
    <path d="M4.8 8.2l2.2 2.2 4.2-4.4" fill="none" stroke="var(--bg-base)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const IconMail = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" {...stroke}>
    <rect x="2.5" y="4" width="15" height="12" rx="2" />
    <path d="m3 5.5 7 5 7-5" />
  </svg>
)
export const IconGmail = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <rect x="2" y="4" width="16" height="12" rx="2" fill="#fff" stroke="#d9d9d9" />
    <path d="m2.8 5.4 7.2 5.4 7.2-5.4" fill="none" stroke="#ea4335" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M3 15.3V6" stroke="#4285f4" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M17 15.3V6" stroke="#34a853" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)
export const IconOutlook = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <rect x="1.5" y="3.5" width="17" height="13" rx="2.5" fill="#0a64c8" />
    <ellipse cx="8" cy="10" rx="3" ry="3.4" fill="none" stroke="#fff" strokeWidth="1.6" />
  </svg>
)

/** Password / text input with a label and an optional show-hide eye. Controlled or uncontrolled. */
export function TpbField({
  label, type = 'text', placeholder, value, onChange, eye = false, defaultValue,
}: {
  label: string; type?: string; placeholder?: string; value?: string; defaultValue?: string
  onChange?: (v: string) => void; eye?: boolean
}) {
  const id = useId()
  const [shown, setShown] = useState(false)
  return (
    <div className="tps-field">
      <label className="tps-label" htmlFor={id}>{label}</label>
      <div className="tps-input">
        <input
          id={id}
          type={eye && shown ? 'text' : type}
          placeholder={placeholder}
          {...(value !== undefined ? { value, onChange: (e) => onChange?.(e.target.value) } : { defaultValue })}
        />
        {eye && (
          <button type="button" className="tps-eye" aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown} onClick={() => setShown((s) => !s)}>
            <IconEye off={!shown} />
          </button>
        )}
      </div>
    </div>
  )
}

export function TpbRequirements({ value, forceMet }: { value: string; forceMet?: boolean[] }) {
  const met = passwordRules.map((r, i) => (forceMet ? forceMet[i] : r.test(value)))
  const score = met.filter(Boolean).length
  return (
    <div className="tps-stack tps-stack--16">
      <div className="tps-strength" role="progressbar" aria-label="Password strength" aria-valuemin={0} aria-valuemax={4} aria-valuenow={score}>
        <span style={{ width: `${Math.max(score, 0) * 25}%` }} />
      </div>
      <p className="tps-reqs__title">You Password Must Contain</p>
      <ul className="tps-reqs">
        {passwordRules.map((r, i) => (
          <li key={r.id} className={`tps-req${met[i] ? ' is-met' : ''}`}>
            <IconCheckCircle /> <span>{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const TpbToast = ({ children }: { children: ReactNode }) => (
  <div className="tps-toast" role="status">
    <IconCheckCircle size={16} />
    {children}
  </div>
)

/** Small illustration: three stacked "email" cards (Reset Email Sent). */
export const TpbMailArt = () => (
  <svg width="106" height="80" viewBox="0 0 106 80" aria-hidden="true">
    <g fill="var(--bg-base)" strokeDasharray="3 2">
      <rect x="1" y="11" width="69" height="62" rx="7" stroke="var(--border-soft)" />
      <rect x="37" y="11" width="69" height="62" rx="7" stroke="var(--border-soft)" />
      <rect x="18" y="3" width="70" height="62" rx="8" stroke="var(--primary-border)" />
    </g>
    <circle cx="33" cy="22" r="6" fill="none" stroke="var(--primary-border)" />
    <rect x="43" y="20" width="36" height="5" rx="2" fill="var(--primary-focus)" />
    <rect x="25" y="34" width="56" height="26" rx="4" fill="var(--bg-fill2)" />
    <rect x="29" y="38" width="19" height="5" rx="2" fill="var(--primary-border)" />
    <rect x="29" y="47" width="48" height="5" rx="2" fill="var(--primary-focus)" />
    <rect x="29" y="55" width="34" height="3" rx="1.5" fill="var(--primary-focus)" />
  </svg>
)

/** Small illustration: a card with a key (Set a new password). */
export const TpbKeyArt = () => (
  <svg width="102" height="80" viewBox="0 0 102 80" aria-hidden="true">
    <rect x="10" y="0" width="82" height="70" rx="12" fill="var(--primary-accent)" />
    <rect x="16" y="8" width="70" height="8" rx="4" fill="var(--bg-fill2)" />
    <rect x="2" y="16" width="98" height="56" rx="9" fill="var(--bg-base)" stroke="var(--primary-border)" strokeWidth="1.5" />
    <circle cx="18" cy="32" r="5" fill="none" stroke="var(--primary-text)" strokeWidth="1.6" />
    <path d="m21.5 35.5 11 11m-3-3 3 3m-6-6 3 3" fill="none" stroke="var(--primary-text)" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="40" y="24" width="52" height="7" rx="3.5" fill="var(--primary-focus)" />
    <rect x="40" y="35" width="26" height="5" rx="2.5" fill="var(--bg-fill2)" />
    <rect x="10" y="53" width="28" height="12" rx="4" fill="var(--bg-fill1)" stroke="var(--border-soft)" />
    <rect x="44" y="53" width="48" height="12" rx="4" fill="var(--primary-key)" />
  </svg>
)
