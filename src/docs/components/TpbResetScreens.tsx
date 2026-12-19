import { useState } from 'react'
import artFluid from '../../assets/docs/templates/shared/art-fluid.webp'
import { IconGmail, IconOutlook, TpbField, TpbMailArt, TpbMono, TpbToast } from './TpbParts'
import { TpbScreen } from './TpbScreen'
import { deviceSize } from './tpbData'
import type { TpbDevice } from './tpbData'

const Resend = () => {
  const [sent, setSent] = useState(false)
  return (
    <>
      <p className="tps-sub">
        Can’t find the email?{' '}
        <button type="button" className="tps-link" onClick={() => setSent(true)}>Resend email</button>
      </p>
      {sent && <TpbToast>Reset mail has been sent</TpbToast>}
    </>
  )
}

/** Full page with image: art on the left, "Email Sent" column on the right (Figma "Reset Email Sent" · Full page w/Image). */
export function ResetFullPageImage({ maxWidth }: { maxWidth?: number }) {
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label="Reset Email Sent, full page with image">
      <div className="tps-split">
        <img className="tps-art" src={artFluid} alt="" />
        <div className="tps-center">
          <div className="tps-col" style={{ width: 360, gap: 32 }}>
            <div className="tps-stack tps-stack--24">
              <TpbMailArt />
              <div className="tps-stack" style={{ gap: 8 }}>
                <h2 className="tps-title">Email Sent</h2>
                <p className="tps-sub">The email was sent successfully. Please check your inbox for password recovery instructions.</p>
              </div>
            </div>
            <div className="tps-stack" style={{ gap: 16 }}>
              <button type="button" className="tps-btn tps-btn--secondary"><IconGmail /> Open Gmail</button>
              <Resend />
            </div>
          </div>
        </div>
      </div>
    </TpbScreen>
  )
}

/** Alert simple: a small elevated card on a black surface (Figma "Reset Email Sent" · Alert Simple). */
export function ResetAlertSimple({ maxWidth }: { maxWidth?: number }) {
  return (
    <TpbScreen width={1920} height={1024} maxWidth={maxWidth} label="Reset Email Sent, alert layout">
      <div className="tps-center" style={{ background: 'var(--tps-backdrop)' }}>
        <div className="tps-stack tps-stack--24" style={{ width: 400, padding: '32px 24px', background: 'var(--bg-base)', border: '1px solid var(--border-soft)', borderRadius: 16 }}>
          <div className="tps-stack tps-stack--24" style={{ alignItems: 'center' }}>
            <TpbMono />
            <div className="tps-stack tps-center-text" style={{ gap: 8 }}>
              <h2 className="tps-title">Reset Email Sent</h2>
              <p className="tps-sub">We’ve sent password recovery instructions to account@matrstudio.com.</p>
            </div>
          </div>
          <div className="tps-stack" style={{ gap: 16, alignItems: 'center' }}>
            <div className="tps-stack" style={{ gap: 12, width: '100%' }}>
              <button type="button" className="tps-btn tps-btn--secondary"><IconGmail /> Open Gmail</button>
              <button type="button" className="tps-btn tps-btn--secondary"><IconOutlook /> Open Outlook</button>
            </div>
            <Resend />
          </div>
        </div>
      </div>
    </TpbScreen>
  )
}

/** The Responsive section's screen (Figma draws the "Reset password" request form with the sent toast). */
export function ResetPasswordResponsive({ device, maxWidth }: { device: TpbDevice; maxWidth?: number }) {
  const { width, height } = deviceSize[device]
  return (
    <TpbScreen width={width} height={height} maxWidth={maxWidth} label={`Reset password screen, ${device}`}>
      <div className="tps-center" style={{ padding: device === 'mobile' ? 20 : 0 }}>
        <div className="tps-stack tps-stack--24" style={{ width: device === 'mobile' ? '100%' : 400 }}>
          <div className="tps-stack tps-stack--16">
            <TpbMono />
            <div className="tps-stack" style={{ gap: 6 }}>
              <h2 className="tps-title">Reset password</h2>
              <p className="tps-sub">Enter the email address you registered with and we'll isend you the reset instructions</p>
            </div>
          </div>
          <div className="tps-stack tps-stack--16">
            <TpbField label="Email Address" type="email" />
            <button type="button" className="tps-btn tps-btn--primary" disabled>Send Reset Instructions (00:52)</button>
          </div>
          <hr className="tps-divider" />
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="button" className="tps-btn tps-btn--secondary"><IconGmail /> Open Gmail</button>
            <button type="button" className="tps-btn tps-btn--secondary"><IconOutlook /> Open Outlook</button>
          </div>
        </div>
      </div>
      <TpbToast>Reset mail has been sent</TpbToast>
    </TpbScreen>
  )
}

