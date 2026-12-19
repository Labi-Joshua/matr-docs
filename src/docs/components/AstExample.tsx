import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './AstExample.css'

// Small tokenizer for the TS/TSX snippets: comments, strings, keywords, JSX tags and attribute names.
const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|export|function|return|const|type|interface)\b|(<\/?[A-Za-z][\w.]*|\/>)|(\b[a-zA-Z][\w-]*)(?==)/g

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  line.replace(TOKEN, (match: string, com: string, str: string, kw: string, tag: string, attr: string, offset: number) => {
    if (offset > last) out.push(line.slice(last, offset))
    const cls = com ? 'com' : str ? 'str' : kw || tag ? 'kw' : attr ? 'attr' : ''
    out.push(
      <span key={offset} className={cls ? `ast-tok--${cls}` : undefined}>
        {match}
      </span>,
    )
    last = offset + match.length
    return match
  })
  if (last < line.length) out.push(line.slice(last))
  return out
}

const COLLAPSED = 196
const ClipboardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="3.5" y="2.5" width="9" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M6 2.5h4v1.5a.5.5 0 0 1-.5.5h-3A.5.5 0 0 1 6 4V2.5Z" stroke="currentColor" strokeWidth="1.2" />
  </svg>
)
const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="m3.5 8.5 3 3 6-6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for non-secure contexts
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

interface AstExampleProps {
  /** The example file's complete source (import it with `?raw`); this is also exactly what renders in the preview. */
  code: string
  /** File name shown on the first tab, e.g. AstBrandLogosExample.tsx. */
  filename: string
  /** Second tab: the typed data this preview is built from. */
  data: { name: string; code: string }
  /** Preview content: the rendered example component. */
  children: ReactNode
  /** Accessible name of the whole example. */
  label: string
}

/** Figma "Example": a preview box joined to a collapsed code block (tabs, copy button, Expand code). */
export function AstExample({ code, filename, data, children, label }: AstExampleProps) {
  const uid = useId()
  const [tab, setTab] = useState<'react' | 'data'>('react')
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [fullHeight, setFullHeight] = useState(0)
  const bodyRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const shown = tab === 'react' ? code : data.code
  const lines = shown.replace(/\n$/, '').split('\n')

  // Measure the expanded height so expanding/collapsing can animate between two pixel values.
  useLayoutEffect(() => {
    const el = bodyRef.current
    if (!el) return
    const measure = () => setFullHeight(el.scrollHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [lines.length])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopy = async () => {
    if (await copyText(shown)) {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    }
  }

  const height = open ? Math.max(fullHeight, COLLAPSED) : COLLAPSED
  const needsToggle = fullHeight > COLLAPSED + 1
  const activeName = tab === 'react' ? filename : data.name

  return (
    <div className="ast-example" role="group" aria-label={label}>
      <div className="ast-example__preview">{children}</div>
      <div className={`ast-code${open ? ' is-open' : ''}`} style={{ height }}>
        <div className="ast-code__area" ref={bodyRef}>
          <div className="ast-code__tabs">
            <div className="ast-code__tablist" role="tablist" aria-label="Code view">
              <button
                type="button"
                role="tab"
                id={`${uid}-react`}
                aria-selected={tab === 'react'}
                aria-controls={`${uid}-panel`}
                className={`ast-code__tab${tab === 'react' ? ' is-active' : ''}`}
                onClick={() => setTab('react')}
              >
                {filename}
              </button>
              <button
                type="button"
                role="tab"
                id={`${uid}-data`}
                aria-selected={tab === 'data'}
                aria-controls={`${uid}-panel`}
                className={`ast-code__tab${tab === 'data' ? ' is-active' : ''}`}
                onClick={() => setTab('data')}
              >
                {data.name}
              </button>
            </div>
            <button type="button" className="ast-code__copy" onClick={onCopy} aria-label={copied ? 'Copied' : `Copy ${activeName}`}>
              {copied ? <CheckIcon /> : <ClipboardIcon />}
              <span className="ast-code__copied" role="status">
                {copied ? 'Copied' : ''}
              </span>
            </button>
          </div>
          <div className="ast-code__block" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${tab}`} tabIndex={0}>
            <div className="ast-code__gutter" aria-hidden="true">
              {lines.map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>
            <pre className="ast-code__pre">
              <code>
                {lines.map((line, i) => (
                  <span key={i} className="ast-code__line">
                    {line === '' ? '​' : highlight(line)}
                    {'\n'}
                  </span>
                ))}
              </code>
            </pre>
          </div>
          {open && needsToggle && (
            <div className="ast-code__collapse">
              <button type="button" className="ast-code__btn" onClick={() => setOpen(false)}>
                Collapse code
              </button>
            </div>
          )}
        </div>
        {!open && needsToggle && (
          <>
            <div className="ast-code__fade" aria-hidden="true" />
            <button type="button" className="ast-code__btn ast-code__expand" onClick={() => setOpen(true)} aria-expanded={false}>
              Expand code
            </button>
          </>
        )}
      </div>
    </div>
  )
}
