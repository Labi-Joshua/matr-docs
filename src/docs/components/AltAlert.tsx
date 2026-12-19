import { Fragment } from 'react'
import type { ReactNode } from 'react'
import box from '../../assets/docs/components/alert/box.svg'
import closeX from '../../assets/docs/components/alert/x.svg'
import { MaskIcon } from './Icon'
import './AltTones.css'
import './AltAlert.css'

export type AltVariant = 'outline' | 'strong' | 'soft' | 'soft-outline'
export type AltTone = 'primary' | 'neutral' | 'success' | 'error' | 'warning' | 'info'

/** A text-link action ("Button / Link" in Figma). Renders a <button>, or an <a> when `href` is given. */
export interface AltAction {
  label: string
  onClick?: () => void
  href?: string
}

export interface AltAlertProps {
  /** Outline (default), Strong, Soft or Soft Outline. */
  variant?: AltVariant
  /** Status colour: primary (default), neutral, success, error, warning or info. */
  tone?: AltTone
  /** Show the title (Figma "Title", default true). */
  title?: boolean
  /** The title text (Figma "Title Text"). */
  titleText?: string
  /** Show the description (Figma "Description", default true). */
  description?: boolean
  /** The description text (Figma "Description Text"). */
  children?: ReactNode
  /** Lead slot: true shows the default icon, a node replaces it, false hides it. */
  leadSlot?: boolean | ReactNode
  /** Links under the text, separated by a dot. */
  actions?: AltAction[]
  /** Mid slot: a single link at the right-hand end of the message. */
  midSlot?: AltAction
  /** Trial slot: true shows the close button (calls `onDismiss`), a node replaces it, false hides it. */
  trialSlot?: boolean | ReactNode
  onDismiss?: () => void
  /** Underline the links (used by the ready-made blocks). */
  underlineLinks?: boolean
  /** `alert` interrupts screen readers; `status` (default) is polite. */
  role?: 'alert' | 'status'
  className?: string
}

/** Link-style button used for alert actions. */
export function AltLink({ action, className = '' }: { action: AltAction; className?: string }) {
  if (action.href) {
    return (
      <a className={`alt__link ${className}`} href={action.href} onClick={action.onClick}>
        {action.label}
      </a>
    )
  }
  return (
    <button type="button" className={`alt__link ${className}`} onClick={action.onClick}>
      {action.label}
    </button>
  )
}

/** Alert (Figma "Alert"): an inline message with a lead icon, title, description, optional links and a close button. */
export function AltAlert({
  variant = 'outline',
  tone = 'primary',
  title = true,
  titleText = 'Alert Message',
  description = true,
  children = 'Insert your alert description here',
  leadSlot = true,
  actions,
  midSlot,
  trialSlot = true,
  onDismiss,
  underlineLinks = false,
  role = 'status',
  className = '',
}: AltAlertProps) {
  const lead = leadSlot === true ? <MaskIcon src={box} size={20} /> : leadSlot === false ? null : leadSlot
  const trial =
    trialSlot === true ? (
      <button type="button" className="alt__close" onClick={onDismiss} aria-label="Dismiss">
        <MaskIcon src={closeX} size={16} />
      </button>
    ) : trialSlot === false ? null : (
      trialSlot
    )

  return (
    <div
      role={role}
      className={`alt alt--${variant} fb-tone fb-tone--${tone}${underlineLinks ? ' alt--underline' : ''} ${className}`}
    >
      {lead && <span className="alt__lead">{lead}</span>}
      <div className="alt__mid">
        <div className="alt__col">
          {(title || description) && (
            <div className="alt__text">
              {title && <p className="alt__title">{titleText}</p>}
              {description && <p className="alt__desc">{children}</p>}
            </div>
          )}
          {actions && actions.length > 0 && (
            <div className="alt__actions">
              {actions.map((a, i) => (
                <Fragment key={`${a.label}-${i}`}>
                  {i > 0 && <span className="alt__dot" aria-hidden="true" />}
                  <AltLink action={a} />
                </Fragment>
              ))}
            </div>
          )}
        </div>
        {midSlot && <AltLink action={midSlot} className="alt__link--trail" />}
      </div>
      {trial && <span className="alt__trial">{trial}</span>}
    </div>
  )
}
