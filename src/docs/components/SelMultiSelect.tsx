import { useCallback, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import chevronDown from '../../assets/docs/components/select/chevron-down.svg'
import xIcon from '../../assets/docs/components/select/x.svg'
import { MaskIcon } from './Icon'
import { SelPopover } from './SelPopover'
import { multiOptions } from './selData'
import './SelSelect.css'

export type SelMultiVariant = 'labeled' | 'without-labels' | 'badges-below'

interface SelMultiSelectProps {
  label: string
  variant?: SelMultiVariant
  /** Choices for the "Without Labels" list. */
  options?: string[]
  defaultValue?: string[]
  placeholder?: string
}

const check = (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function Tags({ tags, onRemove, below = false }: { tags: string[]; onRemove: (t: string) => void; below?: boolean }) {
  if (!tags.length) return null
  return (
    <ul className={`sel__tags${below ? ' sel__tags--below' : ''}`} aria-label="Selected" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {tags.map((t) => (
        <li key={t} className="sel-tag">
          <span className="sel-tag__label">{t}</span>
          <button type="button" className="sel-tag__remove" aria-label={`Remove ${t}`} onClick={() => onRemove(t)}>
            <MaskIcon src={xIcon} size={12} />
          </button>
        </li>
      ))}
    </ul>
  )
}

/**
 * Multi Select (Figma "Multi Select": Labeled, Without Labels, Badges Below).
 * Labeled / Badges Below: a tag field. Type and press Enter or comma to add, Backspace on an empty field removes the
 * last tag, each tag has its own remove button. Without Labels: a checkbox list that summarises as "N items selected".
 */
export function SelMultiSelect({
  label,
  variant = 'labeled',
  options = multiOptions,
  defaultValue = [],
  placeholder = 'Enter User',
}: SelMultiSelectProps) {
  const uid = useId()
  const [values, setValues] = useState<string[]>(defaultValue)

  if (variant === 'without-labels') {
    return <SelMultiList uid={uid} label={label} options={options} values={values} setValues={setValues} />
  }

  return (
    <TagField uid={uid} label={label} placeholder={placeholder} values={values} setValues={setValues} below={variant === 'badges-below'} />
  )
}

function TagField({
  uid, label, placeholder, values, setValues, below,
}: { uid: string; label: string; placeholder: string; values: string[]; setValues: (v: string[]) => void; below: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [text, setText] = useState('')
  const add = (raw: string) => {
    const v = raw.trim().replace(/,$/, '')
    if (v && !values.includes(v)) setValues([...values, v])
    setText('')
  }
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      add(text)
    } else if (e.key === 'Backspace' && !text && values.length) {
      setValues(values.slice(0, -1))
    }
  }
  const remove = (t: string) => {
    setValues(values.filter((x) => x !== t))
    inputRef.current?.focus()
  }

  return (
    <div className="sel" role="group" aria-labelledby={`${uid}-label`}>
      <label className="sel__label" id={`${uid}-label`} htmlFor={`${uid}-input`}>
        {label}
      </label>
      <div className="sel__field sel__field--tags" onClick={() => inputRef.current?.focus()}>
        {!below && <Tags tags={values} onRemove={remove} />}
        <input
          ref={inputRef}
          id={`${uid}-input`}
          className="sel__input"
          value={text}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => text.trim() && add(text)}
        />
      </div>
      {below && <Tags tags={values} onRemove={remove} below />}
    </div>
  )
}

function SelMultiList({
  uid, label, options, values, setValues,
}: { uid: string; label: string; options: string[]; values: string[]; setValues: (v: string[]) => void }) {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const close = useCallback(() => setOpen(false), [])
  const toggle = (o: string) => setValues(values.includes(o) ? values.filter((v) => v !== o) : [...values, o])
  const summary =
    values.length === 0 ? 'Select items' : `${values.length} ${values.length === 1 ? 'item' : 'items'} selected`

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (open) setActive((i) => Math.min(options.length - 1, i + 1))
        else setOpen(true)
        return
      case 'ArrowUp':
        e.preventDefault()
        if (open) setActive((i) => Math.max(0, i - 1))
        else setOpen(true)
        return
      case 'Home':
        if (open) {
          e.preventDefault()
          setActive(0)
        }
        return
      case 'End':
        if (open) {
          e.preventDefault()
          setActive(options.length - 1)
        }
        return
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (open) toggle(options[active])
        else setOpen(true)
        return
      case 'Escape':
        if (open) {
          e.preventDefault()
          setOpen(false)
        }
        return
      case 'Tab':
        setOpen(false)
    }
  }

  return (
    <div className="sel">
      <label className="sel__label" htmlFor={`${uid}-trigger`}>
        {label}
      </label>
      <button
        ref={anchorRef}
        id={`${uid}-trigger`}
        type="button"
        role="combobox"
        className={`sel__field${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${uid}-list`}
        aria-activedescendant={open ? `${uid}-opt-${active}` : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onKeyDown}
      >
        <span className={`sel__value${values.length ? '' : ' is-placeholder'}`}>{summary}</span>
        <MaskIcon src={chevronDown} size={20} className="sel__chevron" />
      </button>
      <SelPopover anchorRef={anchorRef} open={open} onClose={close} id={`${uid}-list`} aria-labelledby={`${uid}-trigger`} aria-multiselectable>
        {options.map((o, i) => {
          const on = values.includes(o)
          return (
            <div
              key={o}
              id={`${uid}-opt-${i}`}
              role="option"
              aria-selected={on}
              className={`sel-opt${i === active ? ' is-active' : ''}${on ? ' is-selected' : ''}`}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => toggle(o)}
            >
              <span className="sel-opt__box">{on && check}</span>
              <span className="sel-opt__label">{o}</span>
            </div>
          )
        })}
      </SelPopover>
    </div>
  )
}
