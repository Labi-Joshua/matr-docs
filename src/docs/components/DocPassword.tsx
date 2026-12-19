import { useId, useState } from 'react'
import eye from '../../assets/docs/components/password/eye.svg'
import { DocField } from './DocInput'
import { MaskIcon } from './Icon'
import './DocPassword.css'

interface DocPasswordProps {
  label?: string
  /** `reset-link` adds the "Forgot Password?" link on the right of the label row. */
  variant?: 'default' | 'reset-link'
}

/** Password field with a show/hide toggle (Figma "Password Default" / "Password with Reset Link"). */
export function DocPassword({ label = 'Password', variant = 'default' }: DocPasswordProps) {
  const id = useId()
  const [value, setValue] = useState('matr-studio1') // 12 characters = the 12 dots drawn in Figma
  const [touched, setTouched] = useState(false)
  const [visible, setVisible] = useState(false)

  return (
    <DocField
      label={label}
      htmlFor={id}
      action={
        variant === 'reset-link' ? (
          <button type="button" className="dpwd__reset" onClick={() => undefined}>
            Forgot Password?
          </button>
        ) : undefined
      }
    >
      <input
        id={id}
        className={`dinp__input${touched ? '' : ' is-pristine'}`}
        type={visible ? 'text' : 'password'}
        value={value}
        autoComplete="off"
        onChange={(e) => {
          setTouched(true)
          setValue(e.target.value)
        }}
      />
      <button
        type="button"
        className="dinp__addon dinp__addon--button dpwd__eye"
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        onClick={() => setVisible((v) => !v)}
      >
        <MaskIcon src={eye} size={20} />
        {visible && <span className="dpwd__slash" aria-hidden="true" />}
      </button>
    </DocField>
  )
}
