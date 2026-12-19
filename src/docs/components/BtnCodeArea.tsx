import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import clipboard from '../../assets/docs/foundations/brand/clipboard.svg'
import { MaskIcon } from './Icon'
import './BtnCodeArea.css'

export interface BtnCodeTab {
  /** Tab label, e.g. "npm" or "Variants.tsx" */
  label: string
  code: string
}

// Tiny tokenizer for the short React/JSX and shell snippets on component pages:
// strings, keywords, JSX tag names / brackets and attribute names.
const TOKEN = /("[^"]*")|\b(import|from|export|default|function|return)\b|(<\/?[A-Za-z][\w.]*|\/?>)|(\b[a-z][\w-]*)(?==)/g

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  line.replace(TOKEN, (match: string, str: string, kw: string, tag: string, attr: string, offset: number) => {
    if (offset > last) out.push(line.slice(last, offset))
    const cls = str ? 'bca-tok--str' : kw || tag ? 'bca-tok--kw' : attr ? 'bca-tok--attr' : ''
    out.push(
      <span key={offset} className={cls}>
        {match}
      </span>,
    )
    last = offset + match.length
    return match
  })
  if (last < line.length) out.push(line.slice(last))
  return out
}

interface BtnCodeAreaProps {
  tabs: BtnCodeTab[]
  /** `full` = standalone block (12px corners); `attached` = the bottom half of an example card (24px bottom corners). */
  attached?: boolean
  /** Syntax-colour the code (JSX). Shell commands stay plain. */
  plain?: boolean
}

/** Figma "Code Area": a tab bar with a copy button over a numbered, syntax-coloured code block. */
export function BtnCodeArea({ tabs, attached = false, plain = false }: BtnCodeAreaProps) {
  const uid = useId()
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const tab = tabs[active]
  const lines = tab.code.split('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tab.code)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable (insecure context / denied): nothing to do */
    }
  }

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    setActive(next)
    document.getElementById(`${uid}-tab-${next}`)?.focus()
  }

  return (
    <div className={`bca${attached ? ' bca--attached' : ''}`}>
      <div className="bca__bar">
        <div className="bca__tabs" role="tablist" aria-label="Code">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              id={`${uid}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={`bca__tab${i === active ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" className="bca__copy" onClick={copy} aria-label={copied ? 'Copied' : 'Copy code'} title={copied ? 'Copied' : 'Copy code'}>
          {copied ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
          ) : (
            <MaskIcon src={clipboard} size={16} />
          )}
        </button>
        <span className="bca__sr" role="status" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
      </div>
      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="bca__body" tabIndex={0}>
        <div className="bca__nums" aria-hidden="true">
          {lines.map((_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <pre className="bca__code">
          <code>
            {lines.map((line, i) => (
              <span className="bca__line" key={i}>
                {plain ? line || '​' : highlight(line)}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
