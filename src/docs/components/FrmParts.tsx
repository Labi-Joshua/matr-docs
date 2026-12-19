import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import './FrmParts.css'

// Form building blocks for the docs (Figma "Form / Header", "Form / Footer", "Form / Success" and the field styles the
// four ready-made forms share). Everything uses theme tokens, so light and dark both work.

const ICONS = {
  star: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />,
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </>
  ),
  frown: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
    </>
  ),
  alert: (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  tick: <path d="m5 12.5 4.5 4.5L19 7.5" />,
} as const

export type FrmIconName = keyof typeof ICONS

export function FrmIcon({ name, size = 20 }: { name: FrmIconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="frm-icon">
      {ICONS[name]}
    </svg>
  )
}

// ---------------------------------------------------------------- Header / Footer / Success

interface FrmHeaderProps {
  title?: string
  description?: string
  icon?: FrmIconName
  showIcon?: boolean
  showDivider?: boolean
  align?: 'left' | 'center'
  headingId?: string
}

/** Top of every Matr Studio form and modal: dashed icon badge, title, muted description and a dashed divider. */
export function FrmHeader({
  title = 'Form title',
  description = 'A short line that explains what this form is for.',
  icon = 'star',
  showIcon = true,
  showDivider = true,
  align = 'left',
  headingId,
}: FrmHeaderProps) {
  return (
    <header className={`frm-header frm-header--${align}`}>
      {showIcon && (
        <span className="frm-badge">
          <FrmIcon name={icon} />
        </span>
      )}
      <div className="frm-header__text">
        <h3 id={headingId} className="frm-header__title">{title}</h3>
        <p className="frm-header__desc">{description}</p>
      </div>
      {showDivider && <hr className="frm-divider" />}
    </header>
  )
}

export function FrmButton({ variant = 'outline', block = false, className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'outline' | 'strong'; block?: boolean }) {
  return <button {...rest} className={`frm-btn frm-btn--${variant}${block ? ' frm-btn--block' : ''} ${className}`} />
}

interface FrmFooterProps {
  layout?: 'right' | 'split' | 'stacked'
  secondaryButton?: boolean
  helperText?: string
  primaryLabel?: string
  secondaryLabel?: string
  /** 'submit' inside a real form; 'button' for static previews. */
  primaryType?: 'submit' | 'button'
  busy?: boolean
  onCancel?: () => void
}

/** Form actions. Primary is the Strong button, secondary is Outline. Right, Split (with a helper line) or Stacked (mobile). */
export function FrmFooter({
  layout = 'right',
  secondaryButton = true,
  helperText = 'Fields marked * are required',
  primaryLabel = 'Submit',
  secondaryLabel = 'Cancel',
  primaryType = 'button',
  busy = false,
  onCancel,
}: FrmFooterProps) {
  const stacked = layout === 'stacked'
  const primary = (
    <FrmButton variant="strong" type={primaryType} block={stacked} disabled={busy} aria-busy={busy || undefined}>
      {busy ? 'Sending…' : primaryLabel}
    </FrmButton>
  )
  const secondary = secondaryButton && (
    <FrmButton variant="outline" type="button" block={stacked} onClick={onCancel}>
      {secondaryLabel}
    </FrmButton>
  )
  return (
    <footer className={`frm-footer frm-footer--${layout}`}>
      {layout === 'split' && <p className="frm-footer__helper">{helperText}</p>}
      <div className="frm-footer__actions">
        {stacked ? (
          <>
            {primary}
            {secondary}
          </>
        ) : (
          <>
            {secondary}
            {primary}
          </>
        )}
      </div>
    </footer>
  )
}

interface FrmSuccessProps {
  title?: string
  message?: string
  buttonLabel?: string
  onDone?: () => void
}

/** Confirmation shown in place of a form after it is sent. */
export function FrmSuccess({
  title = 'Thanks, we got it',
  message = 'We will email you once the team has had a look. This usually takes two working days.',
  buttonLabel = 'Back to Matr Studio',
  onDone,
}: FrmSuccessProps) {
  return (
    <div className="frm-success" role="status">
      <span className="frm-badge">
        <FrmIcon name="check" />
      </span>
      <h3 className="frm-success__title">{title}</h3>
      <p className="frm-success__msg">{message}</p>
      <FrmButton variant="strong" type="button" onClick={onDone}>
        {buttonLabel}
      </FrmButton>
    </div>
  )
}

// ---------------------------------------------------------------- Fields

interface FrmFieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

export function FrmField({ id, label, error, children }: FrmFieldProps) {
  return (
    <div className={`frm-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id} className="frm-field__label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="frm-field__error">
          {error}
        </p>
      )}
    </div>
  )
}

type CommonProps = { id: string; invalid?: boolean }

export function FrmInput({ invalid, ...rest }: InputHTMLAttributes<HTMLInputElement> & CommonProps) {
  return <input {...rest} className="frm-control" aria-invalid={invalid || undefined} aria-describedby={invalid ? `${rest.id}-error` : undefined} />
}

export function FrmTextarea({ invalid, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & CommonProps) {
  return <textarea {...rest} className="frm-control frm-control--area" aria-invalid={invalid || undefined} aria-describedby={invalid ? `${rest.id}-error` : undefined} />
}

export function FrmSelect({
  invalid,
  placeholder,
  options,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & CommonProps & { placeholder: string; options: string[] }) {
  const empty = rest.value === ''
  return (
    <span className="frm-select">
      <select {...rest} className={`frm-control frm-control--select${empty ? ' is-empty' : ''}`} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${rest.id}-error` : undefined}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <span className="frm-select__chev">
        <FrmIcon name="chevron" />
      </span>
    </span>
  )
}

export function FrmCheckbox({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="frm-check" htmlFor={id}>
      <input id={id} type="checkbox" className="frm-check__input" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="frm-check__box">
        <FrmIcon name="tick" size={14} />
      </span>
      <span className="frm-check__label">{label}</span>
    </label>
  )
}
