import { useId, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, KeyboardEvent, ReactNode } from 'react'
import './TpaScreen.css'

// Live form content for the auth templates (Sign In, Sign Up, Verification, Password Reset). Each form validates on
// submit, announces errors, and shows a short confirmation. Layout (dialog, image, simple) is added by TpaLayouts.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function TpaLogo() {
  return (
    <span className="tpa-logo" aria-label="Matr Studio">
      m<i>.</i>
    </span>
  )
}

function Eye({ off }: { off: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1.5 8s2.3-4.5 6.5-4.5S14.5 8 14.5 8 12.2 12.5 8 12.5 1.5 8 1.5 8Z" />
      <circle cx="8" cy="8" r="2" />
      {off && <path d="M2.5 13.5l11-11" />}
    </svg>
  )
}

function Google() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.300A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.900 10.700a5.400 5.400 0 0 1 0-3.400V5H.9a9 9 0 0 0 0 8.100l3-2.400Z" />
      <path fill="#EA4335" d="M9 3.600c1.300 0 2.500.5 3.400 1.300l2.600-2.600A9 9 0 0 0 .9 5l3 2.300C4.600 5.200 6.600 3.600 9 3.600Z" />
    </svg>
  )
}

function Github() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0a8 8 0 0 0-2.5 15.600c.4.100.5-.2.5-.4v-1.400c-2.200.5-2.700-1-2.700-1-.4-.9-.9-1.200-.9-1.200-.7-.5.100-.5.100-.5.800.1 1.200.8 1.200.8.700 1.200 1.900.9 2.300.7.100-.5.300-.9.500-1.100-1.800-.2-3.600-.9-3.600-4 0-.9.300-1.600.8-2.100-.1-.2-.4-1 .1-2.100 0 0 .7-.2 2.200.8a7.500 7.500 0 0 1 4 0c1.500-1 2.200-.8 2.200-.8.400 1.100.2 1.900.1 2.100.5.600.8 1.300.8 2.100 0 3.100-1.900 3.800-3.600 4 .3.300.5.800.5 1.500v2.200c0 .2.100.5.600.4A8 8 0 0 0 8 0Z" />
    </svg>
  )
}

interface FieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  placeholder?: string
  autoComplete?: string
  name?: string
}

/** Label + input + inline error (aria-invalid, aria-describedby). */
export function TpaField({ label, value, onChange, error, type = 'text', placeholder, autoComplete, name }: FieldProps) {
  const id = useId()
  return (
    <div className="tpa-field">
      <label className="tpa-label" htmlFor={id}>{label}</label>
      <div className={`tpa-input${error ? ' tpa-input--error' : ''}`}>
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        />
      </div>
      {error && <p className="tpa-err" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  )
}

/** Password input with a show/hide button. */
export function TpaPasswordField({ label = 'Password', value, onChange, error, autoComplete = 'current-password' }: Omit<FieldProps, 'type' | 'label'> & { label?: string }) {
  const id = useId()
  const [shown, setShown] = useState(false)
  return (
    <div className="tpa-field">
      <label className="tpa-label" htmlFor={id}>{label}</label>
      <div className={`tpa-input${error ? ' tpa-input--error' : ''}`}>
        <input
          id={id}
          type={shown ? 'text' : 'password'}
          value={value}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        />
        <button type="button" className="tpa-eye" aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown} onClick={() => setShown((s) => !s)}>
          <Eye off={shown} />
        </button>
      </div>
      {error && <p className="tpa-err" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  )
}

function Header({ title, children, center = false }: { title: string; children?: ReactNode; center?: boolean }) {
  return (
    <div className={`tpa-head${center ? ' tpa-head--center' : ''}`}>
      <TpaLogo />
      <div className="tpa-head__text">
        <h3 className="tpa-title">{title}</h3>
        {children && <p className="tpa-sub">{children}</p>}
      </div>
    </div>
  )
}

function Socials() {
  return (
    <>
      <div className="tpa-or">Or continue with</div>
      <div className="tpa-socials">
        <button type="button" className="tpa-btn tpa-btn--social"><Google /> Google</button>
        <button type="button" className="tpa-btn tpa-btn--social"><Github /> Github</button>
      </div>
    </>
  )
}

const prevent = (fn: () => void) => (e: FormEvent) => {
  e.preventDefault()
  fn()
}

/** Sign In: email, password, remember me, forgot password, social sign-in. */
export function TpaSignInForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [done, setDone] = useState(false)

  const submit = () => {
    const next: typeof errors = {}
    if (!EMAIL.test(email)) next.email = 'Enter a valid email address.'
    if (!password) next.password = 'Enter your password.'
    setErrors(next)
    setDone(Object.keys(next).length === 0)
  }

  return (
    <>
      <Header title="Sign In">
        Don’t have an account? <button type="button" className="tpa-link">Sign up</button>
      </Header>
      <form className="tpa-form" noValidate onSubmit={prevent(submit)}>
        <div className="tpa-fields">
          <TpaField label="Email" type="email" value={email} onChange={setEmail} error={errors.email} autoComplete="email" />
          <TpaPasswordField value={password} onChange={setPassword} error={errors.password} />
          <div className="tpa-between">
            <label className="tpa-check">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span className="tpa-check__box" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.500 6.200l2.300 2.300 4.700-5" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              Remember me
            </label>
            <button type="button" className="tpa-link">Forgot Password?</button>
          </div>
        </div>
        <button type="submit" className="tpa-btn">Sign In</button>
        {done && <p className="tpa-ok" role="status">Signed in. This is a demo, nothing was sent.</p>}
        <Socials />
      </form>
    </>
  )
}

/** Sign Up: first and last name, email, password, create account, social sign-up. */
export function TpaSignUpForm({ title = 'Create new account', submitLabel = 'Create an Account', terms = false }: { title?: string; submitLabel?: string; terms?: boolean }) {
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const submit = () => {
    const next: Record<string, string> = {}
    if (!first.trim()) next.first = 'Enter your first name.'
    if (!last.trim()) next.last = 'Enter your last name.'
    if (!EMAIL.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 8) next.password = 'Use at least 8 characters.'
    setErrors(next)
    setDone(Object.keys(next).length === 0)
  }

  return (
    <>
      <Header title={title}>
        Already have an account? <button type="button" className="tpa-link">Sign in</button>
      </Header>
      <form className="tpa-form" noValidate onSubmit={prevent(submit)}>
        <div className="tpa-fields">
          <div className="tpa-row">
            <TpaField label="First Name" value={first} onChange={setFirst} error={errors.first} autoComplete="given-name" />
            <TpaField label="Last Name" value={last} onChange={setLast} error={errors.last} autoComplete="family-name" />
          </div>
          <TpaField label="Email" type="email" value={email} onChange={setEmail} error={errors.email} autoComplete="email" />
          <TpaPasswordField value={password} onChange={setPassword} error={errors.password} autoComplete="new-password" />
        </div>
        <button type="submit" className="tpa-btn">{submitLabel}</button>
        {done && <p className="tpa-ok" role="status">Account created. This is a demo, nothing was sent.</p>}
        <Socials />
        {terms && (
          <p className="tpa-note">
            By signing up you agree to Matr Studio’s <button type="button" className="tpa-link">Terms of Service</button> and{' '}
            <button type="button" className="tpa-link">Privacy Policy</button>.
          </p>
        )}
      </form>
    </>
  )
}

/** Six single-digit boxes with auto-advance, backspace and paste. */
export function TpaOtp({ onComplete, label = 'Verification code' }: { onComplete?: (code: string) => void; label?: string }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''))
  const refs = useRef<(HTMLInputElement | null)[]>([])

  const set = (i: number, v: string) => {
    const next = digits.slice()
    next[i] = v
    setDigits(next)
    if (next.every(Boolean)) onComplete?.(next.join(''))
  }
  const onChange = (i: number, e: ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\D/g, '').slice(-1)
    set(i, v)
    if (v && i < 5) refs.current[i + 1]?.focus()
  }
  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus()
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
    if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1]?.focus()
  }
  const onPaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    e.preventDefault()
    const next = Array(6).fill('').map((_, i) => text[i] ?? '')
    setDigits(next)
    refs.current[Math.min(text.length, 5)]?.focus()
    if (next.every(Boolean)) onComplete?.(next.join(''))
  }

  return (
    <div className="tpa-otp" role="group" aria-label={label} onPaste={onPaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1}`}
          onChange={(e) => onChange(i, e)}
          onKeyDown={(e) => onKey(i, e)}
          maxLength={1}
        />
      ))}
    </div>
  )
}

/** Verification: a single "000 - 000" code field (variant "code") or six boxes (variant "boxes"). */
export function TpaVerificationForm({ variant = 'code' }: { variant?: 'code' | 'boxes' }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [resent, setResent] = useState(false)

  const format = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 6)
    return d.length > 3 ? `${d.slice(0, 3)} - ${d.slice(3)}` : d
  }
  const submit = () => {
    const ok = code.replace(/\D/g, '').length === 6
    setError(ok ? '' : 'Enter the 6-digit code.')
    setDone(ok)
  }
  const resend = () => {
    setResent(true)
    window.setTimeout(() => setResent(false), 2500)
  }

  return (
    <>
      <Header title={variant === 'code' ? 'Check your email' : 'Verify your email'}>
        {variant === 'code' ? 'Please enter the 6-digit code sent to account@matrstudio.com' : 'Please enter the 6-digit code we emailed you.'}
      </Header>
      <form className="tpa-form" noValidate onSubmit={prevent(submit)}>
        {variant === 'code' ? (
          <TpaField label="Verification Code" value={code} onChange={(v) => setCode(format(v))} error={error} placeholder="000 - 000" autoComplete="one-time-code" />
        ) : (
          <div className="tpa-field">
            <span className="tpa-label">Verification Code</span>
            <TpaOtp onComplete={(c) => setCode(c)} />
          </div>
        )}
        <button type="submit" className="tpa-btn">{variant === 'code' ? 'Continue' : 'Verify code'}</button>
        {done && <p className="tpa-ok" role="status">Code accepted. This is a demo, nothing was sent.</p>}
        <p className="tpa-sub">
          Didn’t receive the code? <button type="button" className="tpa-link" onClick={resend}>Resend code</button>
          {resent && <span role="status"> Sent again.</span>}
        </p>
        {variant === 'boxes' && (
          <>
            <hr className="tpa-divider" />
            <div className="tpa-socials">
              <button type="button" className="tpa-btn tpa-btn--social">Open Gmail</button>
              <button type="button" className="tpa-btn tpa-btn--social">Open Outlook</button>
            </div>
          </>
        )}
      </form>
    </>
  )
}

/** Password reset request: email address and a send button. */
export function TpaResetForm({ variant = 'graphics' }: { variant?: 'graphics' | 'link' }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = () => {
    const ok = EMAIL.test(email)
    setError(ok ? '' : 'Enter a valid email address.')
    setDone(ok)
  }

  return (
    <>
      {variant === 'graphics' ? (
        <div className="tpa-head tpa-head--center">
          <div className="tpa-art-placeholder" aria-hidden="true">
            <div className="tpa-art-placeholder__sheet">
              {[0, 1, 2].map((i) => (
                <div className="tpa-art-placeholder__row" key={i}><i /><b /></div>
              ))}
            </div>
            <span className="tpa-art-placeholder__lock">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round"><rect x="3.500" y="7" width="9" height="6.500" rx="1.500" /><path d="M5.500 7V5.500a2.500 2.500 0 0 1 5 0V7" /></svg>
            </span>
          </div>
          <div className="tpa-head__text">
            <h3 className="tpa-title">Reset your password</h3>
            <p className="tpa-sub">Enter the email associated with your account to get verification code.</p>
          </div>
        </div>
      ) : (
        <Header title="Reset password">Enter the email associated with your account and we’ll send you a secure link to reset your password.</Header>
      )}
      <form className="tpa-form" noValidate onSubmit={prevent(submit)}>
        <TpaField label="Email Address" type="email" value={email} onChange={setEmail} error={error} placeholder={variant === 'link' ? 'designer@matr.studio' : undefined} autoComplete="email" />
        <button type="submit" className="tpa-btn">{variant === 'graphics' ? 'Send verification code' : 'Send Link'}</button>
        {done && <p className="tpa-ok" role="status">{variant === 'graphics' ? 'Code sent' : 'Link sent'}. This is a demo, nothing was sent.</p>}
      </form>
    </>
  )
}
