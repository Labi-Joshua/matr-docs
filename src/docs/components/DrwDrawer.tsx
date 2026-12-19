import { useId, useState } from 'react'
import chevron from '../../assets/docs/components/drawer/chevron-down.svg'
import flagUs from '../../assets/docs/components/drawer/flag-us.svg'
import mastercard from '../../assets/docs/components/drawer/mastercard.svg'
import wallet from '../../assets/docs/components/drawer/wallet.svg'
import { DlgButton, DlgField } from './DlgDialog'
import type { DlgSide } from './DlgLayer'
import { MaskIcon } from './Icon'
import './DrwDrawer.css'

export type DrwSide = Exclude<DlgSide, 'center'>
export type DrwVariant = 'default' | 'float'

/** Billing form from the Figma drawer: tabs, card fields, country select, address fields. */
export function DrwBillingForm() {
  const [tab, setTab] = useState<'card' | 'paypal'>('card')
  const country = useId()
  const state = useId()
  return (
    <div className="drw-form">
      <div className="drw-form__head">
        <span className="drw-form__icon"><MaskIcon src={wallet} size={20} /></span>
        <div className="drw-form__text">
          <p className="drw-form__title">Billing Details</p>
          <p className="drw-form__desc">Manage cardholder information and regional tax settings.</p>
        </div>
      </div>
      <hr className="drw-form__rule" />
      <div className="drw-tabs" role="tablist" aria-label="Payment method">
        {(['card', 'paypal'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            className={`drw-tabs__tab${tab === t ? ' is-active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'card' ? 'Credit card' : 'PayPal'}
          </button>
        ))}
      </div>
      <div className="drw-form__fields">
        <DlgField label="Name on card" autoComplete="cc-name" />
        <DlgField
          label="Card Number"
          placeholder="0000 0000 0000 0000"
          inputMode="numeric"
          autoComplete="cc-number"
          leading={<img className="drw-form__card" src={mastercard} alt="" width={20} height={14} />}
        />
        <div className="drw-form__cols drw-form__cols--fixed">
          <DlgField label="Expiry Date" autoComplete="cc-exp" />
          <DlgField label="CVV" autoComplete="cc-csc" inputMode="numeric" />
        </div>
      </div>
      <hr className="drw-form__rule" />
      <div className="drw-form__fields">
        <div className="dlg-field">
          <label className="dlg-field__label" htmlFor={country}>Country</label>
          <div className="dlg-field__control drw-select">
            <img src={flagUs} alt="" width={20} height={20} />
            <select id={country} className="drw-select__input" defaultValue="" autoComplete="country-name">
              <option value="" disabled>Select Country</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Nigeria</option>
              <option>Germany</option>
            </select>
            <MaskIcon src={chevron} size={20} />
          </div>
        </div>
        <DlgField label="Address Line 1" autoComplete="address-line1" />
        <DlgField label="Address Line 2" autoComplete="address-line2" />
        <div className="drw-form__cols">
          <div className="dlg-field">
            <label className="dlg-field__label" htmlFor={state}>State</label>
            <div className="dlg-field__control drw-select">
              <select id={state} className="drw-select__input" defaultValue="" autoComplete="address-level1">
                <option value="" disabled />
                <option>California</option>
                <option>New York</option>
                <option>Texas</option>
              </select>
              <MaskIcon src={chevron} size={20} />
            </div>
          </div>
          <DlgField label="Postal Code" autoComplete="postal-code" />
        </div>
      </div>
    </div>
  )
}

interface DrwDrawerProps {
  /** Edge the panel opens from. */
  side?: DrwSide
  /** Default fills the edge; Float sits inset with rounded corners. */
  variant?: DrwVariant
  /** Show the grab handle on the inner edge. */
  handle?: boolean
  onClose?: () => void
  /** Make it a real modal dialog (role, aria-modal). Static previews leave this off. */
  modal?: boolean
  className?: string
}

/**
 * Figma "Drawer": a 460px side panel (or full-width sheet from the top/bottom) with a scrollable body and a footer
 * with Cancel / Save changes. Use inside <DlgLayer side="right"> for a live drawer, or alone for a static preview.
 */
export function DrwDrawer({ side = 'right', variant = 'default', handle = false, onClose, modal = false, className = '' }: DrwDrawerProps) {
  const uid = useId()
  const modalProps = modal ? { role: 'dialog', 'aria-modal': true as const, 'aria-label': 'Billing details', tabIndex: -1 } : {}
  return (
    <div className={`drw drw--${side} drw--${variant} ${className}`} {...modalProps}>
      {handle && <span className="drw__handle" aria-hidden="true" />}
      <div className="drw__body">
        <DrwBillingForm />
      </div>
      <div className="drw__footer">
        <DlgButton onClick={onClose} id={`${uid}-cancel`}>Cancel</DlgButton>
        <DlgButton variant="primary" onClick={onClose} data-autofocus>Save changes</DlgButton>
      </div>
    </div>
  )
}
