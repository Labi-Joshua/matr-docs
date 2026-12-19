import { useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { FupArea } from './FupParts'
import { FrmCheckbox, FrmField, FrmFooter, FrmHeader, FrmInput, FrmSelect, FrmSuccess, FrmTextarea } from './FrmParts'
import type { FormDef } from './frmForms.data'
import './FrmForms.css'

// The four ready-made Matr Studio forms (Figma "Form / Submit Resource", "Contact Support", "Report a Problem",
// "Join Waitlist"). They are real forms: required and format checks on submit, errors announced to screen readers,
// focus moved to the first problem, then the "Form / Success" state in place of the form.

type Values = Record<string, string | boolean>

const blank = (def: FormDef): Values =>
  Object.fromEntries(def.fields.filter((f) => f.type !== 'upload').map((f) => [f.name, f.type === 'checkbox' ? false : '']))

function check(def: FormDef, values: Values): Record<string, string> {
  const out: Record<string, string> = {}
  for (const f of def.fields) {
    const v = values[f.name]
    if (typeof v !== 'string') continue
    const text = v.trim()
    if (f.required && !text) {
      out[f.name] =
        f.type === 'select'
          ? `Choose an option for “${f.label.replace(/[?…]/g, '').trim()}”`
          : f.label.endsWith('?')
            ? `Please answer “${f.label}”`
            : `${f.label} is required`
    } else if (text && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
      out[f.name] = 'Enter a valid email address'
    } else if (text && f.type === 'url' && !/^https?:\/\/\S+\.\S+/.test(text)) {
      out[f.name] = 'Enter a link that starts with https://'
    }
  }
  return out
}

interface FrmFormProps {
  def: FormDef
  device?: 'desktop' | 'mobile'
}

/** A complete, working form. `device` switches between the desktop modal and the full-screen mobile layout. */
export function FrmForm({ def, device = 'desktop' }: FrmFormProps) {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<Values>(() => blank(def))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [summary, setSummary] = useState('')

  const id = (name: string) => `${uid}-${name}`
  const set = (name: string, v: string | boolean) => {
    setValues((cur) => ({ ...cur, [name]: v }))
    if (errors[name]) setErrors((cur) => ({ ...cur, [name]: '' }))
  }

  const reset = () => {
    setValues(blank(def))
    setErrors({})
    setSummary('')
    setBusy(false)
    setDone(false)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = check(def, values)
    const names = Object.keys(found)
    setErrors(found)
    if (names.length) {
      setSummary(`${names.length} field${names.length === 1 ? '' : 's'} need attention: ${names.map((n) => def.fields.find((f) => f.name === n)?.label.replace(/[?…]/g, '').trim()).join(', ')}.`)
      const first = formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(names[0]))}`)
      first?.focus()
      return
    }
    setSummary('')
    setBusy(true)
    window.setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 700)
  }

  const shell = `frm-modal frm-modal--${device}`

  if (done) {
    return (
      <div className={`${shell} frm-modal--success`}>
        <FrmSuccess title={def.successTitle} message={def.successMessage} onDone={reset} />
      </div>
    )
  }

  const headingId = id('form-heading')
  return (
    <form ref={formRef} className={shell} onSubmit={submit} noValidate aria-labelledby={headingId}>
      <FrmHeader icon={def.icon} title={def.title} description={def.description} headingId={headingId} />
      <p className="frm-sr" role="alert">
        {summary}
      </p>
      <div className="frm-panel">
        {def.fields.map((f) => {
          if (f.type === 'checkbox') {
            return <FrmCheckbox key={f.name} id={id(f.name)} label={f.label} checked={!!values[f.name]} onChange={(v) => set(f.name, v)} />
          }
          if (f.type === 'upload') {
            return (
              <div key={f.name} className="frm-field">
                <span className="frm-field__label" id={id(f.name)}>
                  {f.label}
                </span>
                <FupArea label={false} />
              </div>
            )
          }
          const common = { id: id(f.name), invalid: !!errors[f.name], 'aria-required': f.required || undefined }
          return (
            <FrmField key={f.name} id={id(f.name)} label={f.label} error={errors[f.name]}>
              {f.type === 'select' ? (
                <FrmSelect {...common} placeholder={f.placeholder ?? ''} options={f.options ?? []} value={String(values[f.name])} onChange={(e) => set(f.name, e.target.value)} />
              ) : f.type === 'textarea' ? (
                <FrmTextarea {...common} placeholder={f.placeholder} value={String(values[f.name])} onChange={(e) => set(f.name, e.target.value)} />
              ) : (
                <FrmInput {...common} type={f.type === 'text' ? 'text' : f.type} placeholder={f.placeholder} value={String(values[f.name])} onChange={(e) => set(f.name, e.target.value)} autoComplete="off" />
              )}
            </FrmField>
          )
        })}
      </div>
      <FrmFooter layout={device === 'mobile' ? 'stacked' : 'right'} primaryLabel={def.submitLabel} primaryType="submit" busy={busy} onCancel={reset} />
    </form>
  )
}

/** Shows a form at the small size the docs previews use, keeping it fully interactive. */
export function FrmScaled({ scale, children }: { scale: number; children: ReactNode }) {
  return (
    <div className="frm-scaled" style={{ zoom: scale }}>
      {children}
    </div>
  )
}
