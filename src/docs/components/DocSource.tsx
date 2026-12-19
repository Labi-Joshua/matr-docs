import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { loadSource } from '../sources'
import './DocSource.css'

/** A file shown in the panel: either its text, or the repo path (relative to src/) to load lazily on first view. */
export type DocSourceFile = { name: string; code: string } | { name: string; path: string }

interface DocSourceProps {
  files: DocSourceFile[]
  /** Start with the whole file visible instead of the ~196px collapsed window. */
  defaultExpanded?: boolean
  /** Accessible name for the panel, e.g. "Button source". */
  label?: string
}

// ----- tiny highlighter for TS/TSX/CSS: comments, strings, keywords, JSX tags/attributes, numbers, CSS properties -----

const TS_RE =
  /(\/\/.*$)|(\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|export|default|function|return|const|let|var|if|else|type|interface|extends|implements|as|new|typeof|void|for|of|in|switch|case|break|continue|async|await|throw|try|catch|finally|class|static|readonly|true|false|null|undefined)\b|(<\/?[A-Za-z][\w.]*|\/>)|(\b[a-zA-Z_][\w-]*)(?==)|(\b\d+(?:\.\d+)?\b)/g
const CSS_RE =
  /(\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(var\(--[\w-]+\)|#[0-9a-fA-F]{3,8}\b)|(^\s*[\w-]+|\s[\w-]+)(?=\s*:)|(-?\d*\.?\d+(?:px|rem|em|%|s|ms|deg|vh|vw)?)\b|(@[\w-]+)/g

type Kind = 'com' | 'str' | 'kw' | 'attr' | 'num' | 'prop' | 'var'

function highlight(line: string, css: boolean, state: { block: boolean }): ReactNode[] {
  // multi-line /* ... */ comments
  if (state.block) {
    const end = line.indexOf('*/')
    if (end === -1) return [<span key="c" className="dsrc-tok--com">{line}</span>]
    state.block = false
    return [<span key="c" className="dsrc-tok--com">{line.slice(0, end + 2)}</span>, ...highlight(line.slice(end + 2), css, state)]
  }
  const open = line.lastIndexOf('/*')
  if (open !== -1 && line.indexOf('*/', open) === -1 && !/["'`].*\/\*/.test(line)) {
    state.block = true
    return [...highlight(line.slice(0, open), css, state), <span key="o" className="dsrc-tok--com">{line.slice(open)}</span>]
  }
  const out: ReactNode[] = []
  let last = 0
  const re = new RegExp(css ? CSS_RE : TS_RE)
  line.replace(re, (...args: unknown[]) => {
    const match = args[0] as string
    const offset = args[args.length - 2] as number
    const groups = args.slice(1, args.length - 2) as (string | undefined)[]
    if (offset > last) out.push(line.slice(last, offset))
    let kind: Kind | '' = ''
    if (css) {
      kind = groups[0] ? 'com' : groups[1] ? 'str' : groups[2] ? 'var' : groups[3] ? 'prop' : groups[4] ? 'num' : groups[5] ? 'kw' : ''
    } else {
      kind = groups[0] || groups[1] ? 'com' : groups[2] ? 'str' : groups[3] || groups[4] ? 'kw' : groups[5] ? 'attr' : groups[6] ? 'num' : ''
    }
    out.push(
      <span key={offset} className={kind ? `dsrc-tok--${kind}` : undefined}>
        {match}
      </span>,
    )
    last = offset + match.length
    return match
  })
  if (last < line.length) out.push(line.slice(last))
  return out
}

type Loaded = { status: 'loading' } | { status: 'ready'; code: string } | { status: 'error'; message: string }

/**
 * Tabbed, copyable source viewer for the docs: one tab per file (the real repo source, loaded lazily on first view),
 * with line numbers, light syntax colours and an Expand/Collapse button (long files scroll inside the panel).
 */
export function DocSource({ files, defaultExpanded = false, label = 'Source code' }: DocSourceProps) {
  const uid = useId()
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(defaultExpanded)
  const [copied, setCopied] = useState(false)
  const [loaded, setLoaded] = useState<Record<string, Loaded>>({})
  const requested = useRef(new Set<string>())

  const file = files[active] ?? files[0]
  const inline = 'code' in file ? file.code : undefined
  const state: Loaded | undefined = inline !== undefined ? { status: 'ready', code: inline } : loaded[file.name]

  // fetch the active file on first view
  useEffect(() => {
    if (!file || 'code' in file || requested.current.has(file.name)) return
    requested.current.add(file.name)
    const name = file.name
    loadSource(file.path)
      .then((code) => setLoaded((l) => ({ ...l, [name]: { status: 'ready', code: code.replace(/\s+$/, '') } })))
      .catch((e: Error) => setLoaded((l) => ({ ...l, [name]: { status: 'error', message: e.message } })))
  }, [file])

  const code = state?.status === 'ready' ? state.code : ''
  const lines = code ? code.split('\n') : []
  const css = file.name.endsWith('.css')
  const block = { block: false }

  const copy = async () => {
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable (insecure context / denied): nothing to do */
    }
  }

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % files.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + files.length) % files.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = files.length - 1
    else return
    e.preventDefault()
    setActive(next)
    document.getElementById(`${uid}-tab-${next}`)?.focus()
  }

  return (
    <div className={`dsrc${expanded ? ' is-expanded' : ''}`}>
      <div className="dsrc__tabs">
        <div className="dsrc__tablist" role="tablist" aria-label={label}>
          {files.map((f, i) => (
            <button
              key={f.name}
              id={`${uid}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={`dsrc__tab${i === active ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {f.name}
            </button>
          ))}
        </div>
        <button type="button" className="dsrc__copy" onClick={copy} disabled={!code} aria-label={copied ? 'Copied' : `Copy ${file.name}`}>
          {copied ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M10.5 3.5v-.2A1.3 1.3 0 0 0 9.2 2H3.8A1.3 1.3 0 0 0 2.5 3.3v5.4A1.3 1.3 0 0 0 3.8 10h.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="dsrc__body">
        {state?.status === 'error' ? (
          <p className="dsrc__msg" role="alert">Couldn’t load this file. {state.message}</p>
        ) : !code ? (
          <p className="dsrc__msg" aria-live="polite">Loading {file.name}…</p>
        ) : (
          <pre className="dsrc__pre" tabIndex={0} aria-label={`${file.name} source`}>
            <span className="dsrc__lines" aria-hidden="true">
              {lines.map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </span>
            <code className="dsrc__src">
              {lines.map((line, i) => (
                <span key={i} className="dsrc__line">
                  {line ? highlight(line, css, block) : '​'}
                </span>
              ))}
            </code>
          </pre>
        )}
        {!expanded && code && <div className="dsrc__fade" aria-hidden="true" />}
        {code && (
          <button type="button" className="dsrc__toggle" aria-expanded={expanded} aria-controls={`${uid}-panel`} onClick={() => setExpanded((v) => !v)}>
            {expanded ? 'Collapse code' : `Expand code${lines.length > 9 ? ` · ${lines.length} lines` : ''}`}
          </button>
        )}
      </div>
    </div>
  )
}
