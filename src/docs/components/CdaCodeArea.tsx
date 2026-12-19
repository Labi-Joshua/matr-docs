import { useId, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import clipboard from '../../assets/docs/foundations/brand/clipboard.svg'
import { sampleCode } from './cdaSample'
import { MaskIcon } from './Icon'
import './CdaCodeArea.css'

export interface CodeAreaTab {
  label: string
  /** Code for this tab; falls back to the shared `code` prop. */
  code?: string
}

export interface CodeAreaProps {
  /** Show the tab bar with the copy button (Figma "Header"). */
  header?: boolean
  /** Show line numbers (Figma "Number Lines"). */
  numberLines?: boolean
  /** Code shown under every tab that doesn't have its own. */
  code?: string
  tabs?: CodeAreaTab[]
  className?: string
}

const defaultTabs: CodeAreaTab[] = [{ label: 'npm' }, { label: 'bun' }, { label: 'yarn' }, { label: 'pnpm' }]

// Markup highlighter: tag names, attribute names and quoted strings. Everything else stays the default text colour.
const TOKEN = /(<\/?)([A-Za-z][\w-]*)|(\b[a-zA-Z_][\w-]*)(?==)|("[^"]*"|'[^']*')/g

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  line.replace(TOKEN, (match: string, open: string | undefined, tag: string | undefined, attr: string | undefined, str: string | undefined, offset: number) => {
    if (offset > last) out.push(line.slice(last, offset))
    if (tag) {
      out.push(open)
      out.push(<span key={offset} className="cda-tok--tag">{tag}</span>)
    } else if (attr) {
      out.push(<span key={offset} className="cda-tok--attr">{attr}</span>)
    } else {
      out.push(<span key={offset} className="cda-tok--str">{str}</span>)
    }
    last = offset + match.length
    return match
  })
  if (last < line.length) out.push(line.slice(last))
  return out
}

/** Dark code block with tabs, copy button and optional line numbers (Figma "Code Area"). */
export function CodeArea({ header = true, numberLines = true, code = sampleCode, tabs = defaultTabs, className = '' }: CodeAreaProps) {
  const uid = useId()
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const current = tabs[active] ?? tabs[0]
  const text = current.code ?? code
  const lines = text.split('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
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
    <div className={`cda ${className}`}>
      {header && (
        <div className="cda__bar">
          <div className="cda__tabs" role="tablist" aria-label="Code tabs">
            {tabs.map((t, i) => (
              <button
                key={t.label}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${uid}-panel`}
                tabIndex={i === active ? 0 : -1}
                className={`cda__tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button type="button" className="cda__copy" onClick={copy} aria-label={copied ? 'Copied' : 'Copy code'}>
            {copied ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <MaskIcon src={clipboard} size={16} />
            )}
          </button>
        </div>
      )}
      <div id={`${uid}-panel`} role={header ? 'tabpanel' : undefined} aria-labelledby={header ? `${uid}-tab-${active}` : undefined} className="cda__body">
        {numberLines && (
          <span className="cda__lines" aria-hidden="true">
            {lines.map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </span>
        )}
        <pre className="cda__pre" tabIndex={0} aria-label="Code">
          <code>
            {lines.map((line, i) => (
              <span key={i} className="cda__line">
                {line ? highlight(line) : '​'}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
