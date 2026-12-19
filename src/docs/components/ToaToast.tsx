import type { ReactNode } from 'react'
import closeX from '../../assets/docs/components/alert/x.svg'
import star from '../../assets/docs/components/toast/star.svg'
import type { AltTone } from './AltAlert'
import { MaskIcon } from './Icon'
import './AltTones.css'
import './ToaToast.css'

export interface ToaToastProps {
  /** Status colour (Figma "State"): primary (default), neutral, success, error, warning or info. */
  tone?: AltTone
  /** Show the title (Figma "Title", default true). */
  title?: boolean
  /** The title text (Figma "Title Text"). */
  titleText?: string
  /** Show the description (Figma "Description", default true). */
  description?: boolean
  /** The description text (Figma "Description Text"). */
  children?: ReactNode
  /** Leading icon: true shows the star, a node replaces it, false hides it (Figma "Icon", default true). */
  icon?: boolean | ReactNode
  /** Show the Cancel / Confirm buttons (Figma "Action Buttons", default true). */
  actionButtons?: boolean
  primaryAction?: boolean
  secondaryAction?: boolean
  primaryLabel?: string
  secondaryLabel?: string
  onPrimary?: () => void
  onSecondary?: () => void
  /** Show the close button (Figma "Close Button", default false). */
  closeButton?: boolean
  onClose?: () => void
  /** Buttons beside the message (default) or below it. */
  layout?: 'beside' | 'below'
  className?: string
}

/** Toast (Figma "Toast"): a small, temporary message with an icon, text and optional actions. */
export function ToaToast({
  tone = 'primary',
  title = true,
  titleText = 'Toast Title',
  description = true,
  children = 'Toast description message',
  icon = true,
  actionButtons = true,
  primaryAction = true,
  secondaryAction = true,
  primaryLabel = 'Confirm',
  secondaryLabel = 'Cancel',
  onPrimary,
  onSecondary,
  closeButton = false,
  onClose,
  layout = 'beside',
  className = '',
}: ToaToastProps) {
  const lead = icon === true ? <MaskIcon src={star} size={20} /> : icon === false ? null : icon
  return (
    <div role="status" className={`toa fb-tone fb-tone--${tone} toa--${layout} ${className}`}>
      {lead && <span className="toa__icon">{lead}</span>}
      <div className="toa__mid">
        {(title || description) && (
          <div className="toa__text">
            {title && <p className="toa__title">{titleText}</p>}
            {description && <p className="toa__desc">{children}</p>}
          </div>
        )}
        {actionButtons && (primaryAction || secondaryAction) && (
          <div className="toa__actions">
            {secondaryAction && (
              <button type="button" className="toa__btn toa__btn--secondary" onClick={onSecondary}>
                {secondaryLabel}
              </button>
            )}
            {primaryAction && (
              <button type="button" className="toa__btn toa__btn--primary" onClick={onPrimary}>
                {primaryLabel}
              </button>
            )}
          </div>
        )}
      </div>
      {closeButton && (
        <button type="button" className="toa__close" onClick={onClose} aria-label="Dismiss toast">
          <MaskIcon src={closeX} size={16} />
        </button>
      )}
    </div>
  )
}

