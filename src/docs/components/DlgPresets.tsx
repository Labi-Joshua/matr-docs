import { useState } from 'react'
import eye from '../../assets/docs/components/dialog/eye.svg'
import fingerprint from '../../assets/docs/components/dialog/fingerprint.svg'
import github from '../../assets/docs/components/dialog/github.svg'
import wand from '../../assets/docs/components/dialog/wand.svg'
import check from '../../assets/docs/components/dialog/check.svg'
import { DlgButton, DlgDialog, DlgField } from './DlgDialog'
import { MaskIcon } from './Icon'
import './DlgPresets.css'

const GoogleG = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1 11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
  </svg>
)

function PasswordField({ label = 'Password' }: { label?: string }) {
  const [shown, setShown] = useState(false)
  return (
    <DlgField
      label={label}
      type={shown ? 'text' : 'password'}
      defaultValue="••••••••••••"
      autoComplete="current-password"
      trailing={
        <button type="button" className="dlg-eye" aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown} onClick={() => setShown((v) => !v)}>
          <MaskIcon src={eye} size={20} />
        </button>
      }
    />
  )
}

function Divider() {
  return (
    <div className="dlg-or" role="separator">
      <span className="dlg-or__line" />
      <span className="dlg-or__text">Or continue with</span>
      <span className="dlg-or__line" />
    </div>
  )
}

function Socials({ onlyGithub = false }: { onlyGithub?: boolean }) {
  return (
    <div className="dlg-social">
      {!onlyGithub && (
        <DlgButton variant="social">
          <GoogleG />
          Google
        </DlgButton>
      )}
      <DlgButton variant="social">
        <MaskIcon src={github} size={20} />
        Github
      </DlgButton>
    </div>
  )
}

interface PresetProps {
  onClose?: () => void
  modal?: boolean
}

/** Figma preset "Auth - Sign in": email and password, remember me, forgot password, social sign-in. */
export function DlgSignIn({ onClose, modal }: PresetProps) {
  return (
    <DlgDialog
      width={400}
      modal={modal}
      onClose={onClose}
      icon={<MaskIcon src={fingerprint} size={20} />}
      title="Sign In"
      description="Don’t have an account? Sign up"
    >
      <form className="dlg-form" onSubmit={(e) => e.preventDefault()}>
        <div className="dlg-form__fields">
          <DlgField label="Email" type="email" placeholder="designer@matr.studio" autoComplete="email" />
          <PasswordField />
          <div className="dlg-form__row">
            <label className="dlg-check">
              <input type="checkbox" className="dlg-check__input" />
              <span className="dlg-check__box" aria-hidden="true">
                <MaskIcon src={check} size={12} />
              </span>
              Remember me
            </label>
            <a className="dlg-link" href="#forgot" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
          </div>
        </div>
        <DlgButton variant="primary" block type="submit">Sign In</DlgButton>
        <Divider />
        <Socials />
      </form>
    </DlgDialog>
  )
}

/** Figma preset "Auth - Sign up": name, email and password with social sign-up. */
export function DlgSignUp({ onClose, modal }: PresetProps) {
  return (
    <DlgDialog
      width={400}
      modal={modal}
      onClose={onClose}
      icon={<MaskIcon src={wand} size={20} />}
      title="Sign Up"
      description="Already have an account? Sign up"
    >
      <form className="dlg-form" onSubmit={(e) => e.preventDefault()}>
        <div className="dlg-form__fields">
          <div className="dlg-form__cols">
            <DlgField label="First Name" placeholder="Sofia" autoComplete="given-name" />
            <DlgField label="Last Name" placeholder="Patreon" autoComplete="family-name" />
          </div>
          <DlgField label="Email" type="email" placeholder="sofiapat@matr.studio" autoComplete="email" />
          <PasswordField />
        </div>
        <DlgButton variant="primary" block type="submit">Sign Up</DlgButton>
        <Divider />
        <Socials />
      </form>
    </DlgDialog>
  )
}
