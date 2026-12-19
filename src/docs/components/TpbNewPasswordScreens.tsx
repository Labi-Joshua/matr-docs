import { useState } from 'react'
import artFluid from '../../assets/docs/templates/shared/art-fluid.webp'
import { TpbField, TpbKeyArt, TpbMono, TpbRequirements, TpbWordmark } from './TpbParts'
import { TpbScreen } from './TpbScreen'
import { deviceSize, passwordRules } from './tpbData'
import type { TpbDevice } from './tpbData'

/** Simple, centred: key illustration, two fields and one button (Figma "New password" · Simple). */
export function NewPasswordSimple({ maxWidth }: { maxWidth?: number }) {
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label="New password, simple layout">
      <div className="tps-top-left"><TpbWordmark /></div>
      <div className="tps-center">
        <div className="tps-stack" style={{ width: 480, gap: 32 }}>
          <div className="tps-stack tps-center-text" style={{ alignItems: 'center', gap: 16 }}>
            <TpbKeyArt />
            <div className="tps-stack" style={{ gap: 6 }}>
              <h2 className="tps-title">Set a new password</h2>
              <p className="tps-sub">Enter a new password for your account. Make sure it's strong and easy to remember.</p>
            </div>
          </div>
          <div className="tps-stack tps-stack--16">
            <TpbField label="New password" type="password" defaultValue="••••••••••••" eye />
            <TpbField label="Re-enter your new password" type="password" defaultValue="••••••••••••" eye />
            <button type="button" className="tps-btn tps-btn--primary">Update password</button>
          </div>
        </div>
      </div>
    </TpbScreen>
  )
}

/** The working form: requirements tick and the strength bar fills as you type; the button enables when valid and matching. */
function PasswordForm({ title, sub, cta, device }: { title: string; sub: string; cta: string; device: TpbDevice }) {
  const [pw, setPw] = useState('')
  const [again, setAgain] = useState('')
  const valid = passwordRules.every((r) => r.test(pw)) && pw === again
  return (
    <form className="tps-stack tps-stack--24" style={{ width: device === 'mobile' ? '100%' : 480 }} onSubmit={(e) => e.preventDefault()}>
      <div className="tps-stack tps-stack--16">
        <TpbMono />
        <div className="tps-stack" style={{ gap: 6 }}>
          <h2 className="tps-title">{title}</h2>
          <p className="tps-sub">{sub}</p>
        </div>
      </div>
      <div className="tps-stack tps-stack--16">
        <TpbField label="Password" type="password" value={pw} onChange={setPw} eye />
        <TpbField label="Re-enter new password" type="password" value={again} onChange={setAgain} eye />
        <TpbRequirements value={pw} />
        <button type="submit" className="tps-btn tps-btn--primary" disabled={!valid}>{cta}</button>
      </div>
    </form>
  )
}

/** Image full screen: art on the left, working form on the right (Figma "New password" · Image full screen). */
export function NewPasswordImage({ maxWidth }: { maxWidth?: number }) {
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label="New password, image full screen layout">
      <div className="tps-split">
        <img className="tps-art" src={artFluid} alt="" />
        <div className="tps-center">
          <PasswordForm title="Create a new password" sub="Enter a new password to change your password." cta="Change password" device="desktop" />
        </div>
      </div>
    </TpbScreen>
  )
}

/** The Responsive section's screen ("Change Your Password"), per device. */
export function NewPasswordResponsive({ device, maxWidth }: { device: TpbDevice; maxWidth?: number }) {
  const { width, height } = deviceSize[device]
  return (
    <TpbScreen width={width} height={height} maxWidth={maxWidth} label={`Change your password, ${device}`}>
      <div className="tps-center" style={{ padding: device === 'mobile' ? 20 : 0 }}>
        <PasswordForm title="Change Your Password" sub="Enter a new password below to change your password." cta="Reset password" device={device} />
      </div>
    </TpbScreen>
  )
}
