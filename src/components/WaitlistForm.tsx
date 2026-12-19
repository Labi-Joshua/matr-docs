import { Button } from './Button'
import sparkles from '../assets/icons/sparkles.svg'
import divider from '../assets/icons/divider-dashed.svg'
import chevronDown from '../assets/icons/chevron-down.svg'
import sparklesLight from '../assets/icons/sparkles-light.svg'
import dividerLight from '../assets/icons/divider-dashed-light.svg'
import chevronDownLight from '../assets/icons/chevron-down-light.svg'
import { ThemedImg } from './ThemedImg'
import check from '../assets/icons/check.svg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import './WaitlistForm.css'

interface FieldProps {
  label: string
  id: string
  placeholder: string
  type?: string
  trailingIcon?: string
  trailingIconLight?: string
}

function Field({ label, id, placeholder, type = 'text', trailingIcon, trailingIconLight }: FieldProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <div className="field__control">
        <input id={id} className="field__input" type={type} placeholder={placeholder} />
        {trailingIcon && <ThemedImg dark={trailingIcon} light={trailingIconLight ?? trailingIcon} width={20} height={20} />}
      </div>
    </div>
  )
}

/** Form · Join the waitlist — composed from Form/Header, Fields and Form/Footer. */
export function WaitlistForm() {
  const [ref, inView] = useInView<HTMLFormElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <form ref={ref} className={`form${playing ? ' is-playing' : ''}`} onSubmit={(e) => e.preventDefault()}>
      <div className="form__header">
        <span className="form__badge"><ThemedImg dark={sparkles} light={sparklesLight} width={20} height={20} /></span>
        <div className="form__text">
          <h3 className="form__title">Join the waitlist</h3>
          <p className="form__desc">Be first in when Matr Studio opens. We will email you an invite.</p>
        </div>
        <ThemedImg className="form__divider" dark={divider} light={dividerLight} />
      </div>
      <div className="form__fields">
        <Field label="Full name" id="wl-name" placeholder="Ada Lovelace" />
        <Field label="Email" id="wl-email" type="email" placeholder="ada@example.com" />
        <Field label="I am mostly a…" id="wl-role" placeholder="Designer, developer or both" trailingIcon={chevronDown} trailingIconLight={chevronDownLight} />
        <label className="form__check">
          <span className="form__checkbox"><img src={check} alt="" width={16} height={16} /></span>
          Email me when new paths launch
        </label>
      </div>
      <div className="form__footer">
        <Button variant="secondary" size="sm" type="button">Cancel</Button>
        <Button variant="strong" size="sm" type="submit">Join the waitlist</Button>
      </div>
    </form>
  )
}
