import { useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import clipboard from '../../assets/docs/foundations/brand/clipboard.svg'
import { MaskIcon } from './Icon'
import './BrandExample.css'

interface BrandExampleProps {
  /** The rendered preview, shown on the dark/themed panel above the code. */
  children: ReactNode
  /** Source shown in the collapsible code block (and copied by the clipboard button). */
  code: string
  /** File name shown as the second tab, e.g. BrandAppIcon.tsx */
  filename: string
  /** Stack preview items in a column (emails, share cards) instead of a wrapping row (icons). */
  stack?: boolean
}

// One small tokenizer for the tiny React snippets on this page: keywords, strings, JSX tag names, attribute names.
const TOKEN = /("[^"]*")|\b(import|from|export|default|function|return|const)\b|(<\/?[A-Za-z][\w.]*|\/>)|(\b[a-z][\w-]*)(?==)/g

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  line.replace(TOKEN, (match: string, str: string, kw: string, tag: string, attr: string, offset: number) => {
    if (offset > last) out.push(line.slice(last, offset))
    const cls = str ? 'bex-tok--str' : kw || tag ? 'bex-tok--kw' : attr ? 'bex-tok--attr' : ''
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

/**
 * Figma "Example": a themed preview panel on top, with a React code block underneath (a tab bar with a copy button,
 * collapsed to ~5 lines behind a fade with an "Expand code" button).
 */
export function BrandExample({ children, code, filename, stack = false }: BrandExampleProps) {
  const uid = useId()
  const lines = code.split('\n')
  const bodyRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [openHeight, setOpenHeight] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable (insecure context / denied): nothing to do */
    }
  }

  // Collapsed = Figma's 196px window; expanded = the code's own height, measured on click so the height can animate.
  const toggle = () => {
    if (!expanded) setOpenHeight((bodyRef.current?.scrollHeight ?? 0) + 56)
    setExpanded((v) => !v)
  }
  const height = expanded && openHeight ? openHeight : 196

  return (
    <div className="bex">
      <div className={`bex__preview${stack ? " bex__preview--stack" : ""}`}>{children}</div>
      <div className={`bex__code${expanded ? ' is-expanded' : ''}`} style={{ height }}>
        <div className="bex__body" ref={bodyRef} id={`${uid}-code`}>
          <div className="bex__tabs">
            <div className="bex__tablist" role="tablist" aria-label="Code">
              <button type="button" role="tab" aria-selected="true" className="bex__tab is-active">
                React
              </button>
              <span className="bex__tab bex__tab--file">{filename}</span>
            </div>
            <button type="button" className="bex__copy" onClick={copy} aria-label={copied ? 'Copied' : 'Copy code'}>
              {copied ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <MaskIcon src={clipboard} size={16} />
              )}
            </button>
          </div>
          <pre className="bex__pre" tabIndex={0} aria-label={`${filename} source`}>
            <span className="bex__lines" aria-hidden="true">
              {lines.map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </span>
            <code className="bex__src">
              {lines.map((line, i) => (
                <span key={i} className="bex__line">
                  {line ? highlight(line) : '​'}
                </span>
              ))}
            </code>
          </pre>
        </div>
        {!expanded && <div className="bex__fade" aria-hidden="true" />}
        <button
          type="button"
          className="bex__toggle"
          aria-expanded={expanded}
          aria-controls={`${uid}-code`}
          onClick={toggle}
        >
          {expanded ? 'Collapse code' : 'Expand code'}
        </button>
      </div>
    </div>
  )
}
