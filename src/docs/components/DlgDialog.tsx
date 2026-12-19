import { useId } from 'react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import closeIcon from '../../assets/docs/components/dialog/x.svg'
import { MaskIcon } from './Icon'
import './DlgDialog.css'

/** Figma "Button / Primary": primary (orange), secondary (outline) and social (fill1 + border) styles. */
export function DlgButton({
  variant = 'secondary',
  block = false,
  className = '',
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'social'; block?: boolean }) {
  return <button type={type} className={`dlg-btn dlg-btn--${variant}${block ? ' dlg-btn--block' : ''} ${className}`} {...rest} />
}

/** Labelled text field used by the dialog and drawer forms (Figma "Input": 14px label, 36px field, radius 8). */
export function DlgField({
  label,
  trailing,
  leading,
  className = '',
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label: string; trailing?: ReactNode; leading?: ReactNode }) {
  const id = useId()
  return (
    <div className={`dlg-field ${className}`}>
      <label className="dlg-field__label" htmlFor={id}>{label}</label>
      <div className="dlg-field__control">
        {leading}
        <input id={id} className="dlg-field__input" {...rest} />
        {trailing}
      </div>
    </div>
  )
}

interface DlgDialogProps {
  /** Icon shown in the round primary tint at the top-left. */
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  /** Body slot between the header and the footer. */
  children?: ReactNode
  /** Footer actions (right aligned). Omit for no footer. */
  footer?: ReactNode
  /** Shows the close button when given. */
  onClose?: () => void
  /** Make it a real modal dialog (role, aria-modal, labelling). Static previews leave this off. */
  modal?: boolean
  /** Panel width in px (the Figma dialog is 460, the auth presets 400). */
  width?: number
  className?: string
}

/**
 * Figma "Dialog / Presets": header (icon, title, description, close), body slot and footer, drawn at its real
 * size (460px wide by default). Use it inside <DlgLayer> for a live modal, or on its own for a static preview.
 */
export function DlgDialog({ icon, title, description, children, footer, onClose, modal = false, width = 460, className = '' }: DlgDialogProps) {
  const uid = useId()
  const modalProps = modal
    ? { role: 'dialog', 'aria-modal': true as const, 'aria-labelledby': `${uid}-title`, 'aria-describedby': description ? `${uid}-desc` : undefined, tabIndex: -1 }
    : {}
  return (
    <div className={`dlg ${className}`} style={{ width }} {...modalProps}>
      <div className="dlg__header">
        {onClose && (
          <button type="button" className="dlg__close" aria-label="Close dialog" onClick={onClose}>
            <MaskIcon src={closeIcon} size={16} />
          </button>
        )}
        {icon && <span className="dlg__icon">{icon}</span>}
        <div className="dlg__text">
          <p className="dlg__title" id={`${uid}-title`}>{title}</p>
          {description && <p className="dlg__desc" id={`${uid}-desc`}>{description}</p>}
        </div>
      </div>
      {children && <div className="dlg__body">{children}</div>}
      {footer && <div className="dlg__footer">{footer}</div>}
    </div>
  )
}
