import { useId, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import chevronDown from '../../assets/docs/components/input/chevron-down.svg'
import creditCard from '../../assets/docs/components/input/credit-card.svg'
import mail from '../../assets/docs/components/input/mail.svg'
import minus from '../../assets/docs/components/input/minus.svg'
import plus from '../../assets/docs/components/input/plus.svg'
import { MaskIcon } from './Icon'
import './DocInput.css'

/* Live, theme-aware implementations of the Matr Studio Input used by the Input and Password docs pages.
   Anatomy (Figma "Base Input"): a label row, then a 36px box (1px border, 8px radius, e1 shadow) holding an optional
   leading addon, the text field and an optional trailing addon. All colours come from theme tokens. */

interface DocFieldProps {
  label: string
  /** id of the control the label points to */
  htmlFor: string
  /** Optional element on the right of the label row (e.g. the "Forgot Password?" link). */
  action?: ReactNode
  children: ReactNode
}

/** Label + bordered box. The box gets the focus ring whenever something inside it is focused. */
export function DocField({ label, htmlFor, action, children }: DocFieldProps) {
  return (
    <div className="dinp">
      <div className="dinp__head">
        <label className="dinp__label" htmlFor={htmlFor}>
          {label}
        </label>
        {action}
      </div>
      <div className="dinp__box">{children}</div>
    </div>
  )
}

/* ---------------------------------------------------------------- Text */

export function TextInput({ label = 'Label', placeholder = 'Placeholder' }: { label?: string; placeholder?: string }) {
  const id = useId()
  return (
    <DocField label={label} htmlFor={id}>
      <input id={id} className="dinp__input" type="text" placeholder={placeholder} />
    </DocField>
  )
}

/* --------------------------------------------------------------- Email */

export function EmailInput({ variant = 'default' }: { variant?: 'default' | 'icon' | 'send' }) {
  const id = useId()
  return (
    <DocField label="Email" htmlFor={id}>
      <input id={id} className="dinp__input" type="email" placeholder="designer@matr.studio" autoComplete="off" />
      {variant === 'icon' && (
        <span className="dinp__addon dinp__addon--icon dinp__addon--static">
          <MaskIcon src={mail} size={20} />
        </span>
      )}
      {variant === 'send' && (
        <button type="button" className="dinp__addon dinp__addon--divided dinp__addon--button" aria-label="Send">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M17.5 2.5l-8.33 8.33M17.5 2.5l-5.42 15-3.04-6.88-6.88-3.04 15.34-5.08Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </DocField>
  )
}

/* ----------------------------------------------------------------- URL */

const DOMAIN_ENDINGS = ['.com', '.io', '.studio', '.dev', '.app']

export function UrlInput({ variant = 'default' }: { variant?: 'default' | 'domain' | 'protocol' }) {
  const id = useId()
  return (
    <DocField label="URL" htmlFor={id}>
      {variant === 'protocol' && <span className="dinp__addon dinp__addon--divided dinp__addon--start dinp__addon--text">https://</span>}
      <input id={id} className="dinp__input" type="text" inputMode="url" placeholder={variant === 'domain' ? 'Matr Studio' : 'matr.studio'} autoComplete="off" />
      {variant === 'domain' && (
        <span className="dinp__addon dinp__addon--divided dinp__select-wrap">
          <select className="dinp__select" aria-label="Domain ending" defaultValue=".com">
            {DOMAIN_ENDINGS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <MaskIcon src={chevronDown} size={20} className="dinp__chev" />
        </span>
      )}
    </DocField>
  )
}

/* -------------------------------------------------------------- Number */

const onlyDigits = (v: string) => v.replace(/[^\d-]/g, '').replace(/(?!^)-/g, '')

export function NumberInput({ variant = 'default', min = 0, max = 999 }: { variant?: 'default' | 'stepper'; min?: number; max?: number }) {
  const id = useId()
  const [value, setValue] = useState(variant === 'stepper' ? '12' : '')
  const [touched, setTouched] = useState(false)

  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const step = (delta: number) => {
    setTouched(true)
    setValue(String(clamp((parseInt(value, 10) || 0) + delta)))
  }
  const change = (e: ChangeEvent<HTMLInputElement>) => {
    setTouched(true)
    setValue(onlyDigits(e.target.value))
  }

  return (
    <DocField label="Enter Number" htmlFor={id}>
      {variant === 'stepper' && (
        <button type="button" className="dinp__addon dinp__addon--divided dinp__addon--end-edge dinp__addon--button" aria-label="Decrease" onClick={() => step(-1)} disabled={(parseInt(value, 10) || 0) <= min}>
          <MaskIcon src={minus} size={20} />
        </button>
      )}
      <input
        id={id}
        className={`dinp__input${variant === 'stepper' ? ' dinp__input--center' : ''}${variant === 'stepper' && !touched ? ' is-pristine' : ''}`}
        type="text"
        inputMode="numeric"
        placeholder="Enter number here"
        value={value}
        onChange={change}
        onKeyDown={(e) => {
          if (variant !== 'stepper') return
          if (e.key === 'ArrowUp') {
            e.preventDefault()
            step(1)
          }
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            step(-1)
          }
        }}
      />
      {variant === 'stepper' && (
        <button type="button" className="dinp__addon dinp__addon--divided dinp__addon--start-edge dinp__addon--button" aria-label="Increase" onClick={() => step(1)} disabled={(parseInt(value, 10) || 0) >= max}>
          <MaskIcon src={plus} size={20} />
        </button>
      )}
    </DocField>
  )
}

/* --------------------------------------------------------- Color picker */

const HEX = /^#[0-9a-f]{6}$/i

/** Swatch + hex field. The swatch opens the browser's colour picker and follows the hex once it has been edited
 *  (Figma draws the untouched swatch in the brand orange). */
export function ColorPickerInput() {
  const id = useId()
  const [value, setValue] = useState('#3399FF')
  const [touched, setTouched] = useState(false)
  const valid = HEX.test(value)
  const swatch = touched && valid ? value : 'var(--primary-key)'

  const set = (v: string) => {
    setTouched(true)
    setValue(v.startsWith('#') || v === '' ? v : `#${v}`)
  }

  return (
    <DocField label="Color Picker" htmlFor={id}>
      <label className="dinp__swatch" style={{ background: swatch }}>
        <span className="dinp__sr">Choose a colour</span>
        <input type="color" className="dinp__colorinput" value={valid ? value : '#000000'} onChange={(e) => set(e.target.value.toUpperCase())} />
      </label>
      <input
        id={id}
        className="dinp__input dinp__input--hex"
        type="text"
        value={value}
        maxLength={7}
        spellCheck={false}
        aria-invalid={!valid}
        onChange={(e) => set(e.target.value.toUpperCase())}
      />
    </DocField>
  )
}

/* ---------------------------------------------------------- Credit card */

const formatCard = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

export function CardNumberInput() {
  const id = useId()
  const [value, setValue] = useState('')
  return (
    <DocField label="Card Number" htmlFor={id}>
      <input
        id={id}
        className="dinp__input"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="3213 8973 6723 9182"
        value={value}
        onChange={(e) => setValue(formatCard(e.target.value))}
      />
      <span className="dinp__addon dinp__addon--static dinp__addon--card">
        <img src={creditCard} alt="" width={20} height={13} />
      </span>
    </DocField>
  )
}
