import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, RefObject } from 'react'
import { createPortal } from 'react-dom'
import { navigate, usePath } from '../../router'
import searchIcon from '../../assets/docs/search.svg'
import chevronRight from '../../assets/docs/chevron-right.svg'
import catComponents from '../../assets/docs/cat-components.svg'
import catFoundations from '../../assets/docs/cat-foundations.svg'
import catPatterns from '../../assets/docs/cat-patterns.svg'
import catTemplates from '../../assets/docs/cat-templates.svg'
import fileText from '../../assets/icons/file-text.svg'
import { highlightRuns, search, suggestions, tokenize } from '../search'
import type { SearchEntry } from '../searchIndex'
import type { DocsSection } from '../paths'
import { MaskIcon } from './Icon'
import './SearchDialog.css'

const ICONS: Record<DocsSection, string> = {
  'getting-started': fileText,
  foundations: catFoundations,
  components: catComponents,
  patterns: catPatterns,
  templates: catTemplates,
}

/** Keep in step with the .docs-search transitions in SearchDialog.css. */
const CLOSE_MS = 160

interface SearchDialogProps {
  open: boolean
  onClose: () => void
  /** Focus goes back here when the dialog closes, if nothing more specific had focus when it opened. */
  fallbackFocusRef?: RefObject<HTMLElement | null>
}

// Arrow glyphs are drawn as SVG: the "↑ ↓ ↵" characters fall back to colourful emoji-style fonts in some browsers.
type KeyName = 'up' | 'down' | 'enter' | 'esc'
const KEY_PATHS: Record<Exclude<KeyName, 'esc'>, string> = {
  up: 'M6 10V2.5M2.75 5.5 6 2.25l3.25 3.25',
  down: 'M6 2v7.5M2.75 6.5 6 9.75l3.25-3.25',
  enter: 'M10 2.5v3.5a1 1 0 0 1-1 1H2.5M5 4.5 2.5 7 5 9.5',
}

function Kbd({ name }: { name: KeyName }) {
  if (name === 'esc') return <kbd className="docs-search__kbd">esc</kbd>
  return (
    <kbd className="docs-search__kbd docs-search__kbd--icon">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={KEY_PATHS[name]} />
      </svg>
      <span className="docs-search__sr">{name === 'enter' ? 'Enter' : name === 'up' ? 'Up arrow' : 'Down arrow'}</span>
    </kbd>
  )
}

function Highlighted({ text, tokens }: { text: string; tokens: string[] }) {
  return (
    <>
      {highlightRuns(text, tokens).map((run, i) =>
        run.match ? (
          <mark key={i} className="docs-search__mark">
            {run.text}
          </mark>
        ) : (
          <span key={i}>{run.text}</span>
        ),
      )}
    </>
  )
}

/**
 * ⌘K docs search (Figma "Search dialog"): a modal with a query field, grouped results and key hints.
 * This shell owns mounting (so the exit animation can play), scroll lock and focus return; the panel inside owns the
 * query and result state and is re-created on every open, so it always starts fresh.
 */
export function SearchDialog({ open, onClose, fallbackFocusRef }: SearchDialogProps) {
  const openerRef = useRef<HTMLElement | null>(null)

  // Stay mounted for a moment after closing so the fade-out can finish. (State derived from the `open` prop.)
  const [prevOpen, setPrevOpen] = useState(open)
  const [lingering, setLingering] = useState(false)
  if (open !== prevOpen) {
    setPrevOpen(open)
    setLingering(!open)
  }
  useEffect(() => {
    if (!lingering) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(() => setLingering(false), reduced ? 0 : CLOSE_MS)
    return () => window.clearTimeout(t)
  }, [lingering])
  const mounted = open || lingering

  // Start the enter transition one frame after mounting.
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    if (!open) return
    const raf = requestAnimationFrame(() => setEntered(true))
    return () => {
      cancelAnimationFrame(raf)
      setEntered(false)
    }
  }, [open])

  // Remember what had focus (layout effects run before the panel focuses its field) and give focus back on close.
  useLayoutEffect(() => {
    if (open) openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
  }, [open])
  const wasOpen = useRef(false)
  useEffect(() => {
    if (open) {
      wasOpen.current = true
    } else if (wasOpen.current) {
      wasOpen.current = false
      const opener = openerRef.current
      const target = opener && opener !== document.body && document.contains(opener) ? opener : fallbackFocusRef?.current
      target?.focus()
    }
  }, [open, fallbackFocusRef])

  // Lock page scroll while open (compensating for the vanished scrollbar so the layout does not jump).
  useEffect(() => {
    if (!open) return
    const body = document.body
    const prevOverflow = body.style.overflow
    const prevPad = body.style.paddingRight
    const gap = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (gap > 0) body.style.paddingRight = `${gap}px`
    return () => {
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPad
    }
  }, [open])

  if (!mounted) return null
  return createPortal(<SearchPanel visible={open && entered} onClose={onClose} />, document.body)
}

function SearchPanel({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const uid = useId()
  const path = usePath()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => inputRef.current?.focus(), [])

  const tokens = useMemo(() => tokenize(query), [query])
  const groups = useMemo(() => (tokens.length ? search(query) : suggestions(path)), [query, tokens, path])
  // Each group with the flat index of its first row, so rows can be numbered without mutating anything while rendering.
  const rows = useMemo(
    () => groups.map((group, gi) => ({ group, start: groups.slice(0, gi).reduce((n, g) => n + g.items.length, 0) })),
    [groups],
  )
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups])
  const activeIndex = Math.min(active, Math.max(flat.length - 1, 0))

  // Keep the active row in view while arrowing through a long list.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const choose = (entry: SearchEntry | undefined) => {
    if (!entry) return
    onClose()
    navigate(entry.path)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (flat.length) setActive((activeIndex + 1) % flat.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (flat.length) setActive((activeIndex - 1 + flat.length) % flat.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(flat[activeIndex])
    } else if (e.key === 'Tab') {
      // Focus trap: the only tab stops are the field and the esc button.
      e.preventDefault()
      const onInput = document.activeElement === inputRef.current
      const forward = !e.shiftKey
      if (forward === onInput) closeBtnRef.current?.focus()
      else inputRef.current?.focus()
    }
  }

  const listId = `${uid}-results`
  const optionId = (i: number) => `${uid}-option-${i}`

  return (
    <div className={`docs-search${visible ? ' is-visible' : ''}`} onKeyDown={onKeyDown}>
      <div className="docs-search__overlay" onMouseDown={onClose} aria-hidden="true" />
      <div className="docs-search__dialog" role="dialog" aria-modal="true" aria-label="Search the docs">
        <div className="docs-search__input-row">
          <MaskIcon src={searchIcon} size={20} className="docs-search__search-icon" />
          <input
            ref={inputRef}
            className="docs-search__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={flat.length ? optionId(activeIndex) : undefined}
            aria-label="Search the docs"
            placeholder="Search docs"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
          />
          <button ref={closeBtnRef} type="button" className="docs-search__kbd docs-search__esc" onClick={onClose} aria-label="Close search">
            esc
          </button>
        </div>

        <div ref={listRef} className="docs-search__results" id={listId} role="listbox" aria-label="Results">
          {groups.length === 0 && (
            <div className="docs-search__empty">
              <p className="docs-search__empty-title">
                No results for <span>“{query.trim()}”</span>
              </p>
              <p className="docs-search__empty-hint">Try a component or page name, like Button, Colors or Sign In.</p>
            </div>
          )}
          {rows.map(({ group, start }) => (
            <div key={group.label} role="group" aria-label={group.label} className="docs-search__group">
              <p className="docs-search__group-label" aria-hidden="true">
                {group.label}
              </p>
              {group.items.map((entry, n) => {
                const i = start + n
                const isActive = i === activeIndex
                return (
                  <div
                    key={entry.id}
                    id={optionId(i)}
                    data-index={i}
                    role="option"
                    aria-selected={isActive}
                    className={`docs-search__result${isActive ? ' is-active' : ''}`}
                    onMouseMove={() => !isActive && setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(entry)}
                  >
                    <span className="docs-search__result-icon">
                      <MaskIcon src={ICONS[entry.section]} size={16} />
                    </span>
                    <span className="docs-search__result-text">
                      <span className="docs-search__result-title">
                        <Highlighted text={entry.title} tokens={tokens} />
                      </span>
                      <span className="docs-search__result-sub">
                        <Highlighted text={entry.subtitle} tokens={tokens} />
                      </span>
                    </span>
                    {isActive && <MaskIcon src={chevronRight} size={16} className="docs-search__result-enter" />}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <div className="docs-search__footer">
          <span className="docs-search__hint">
            <Kbd name="up" />
            <Kbd name="down" />
            <span>to navigate</span>
          </span>
          <span className="docs-search__hint">
            <Kbd name="enter" />
            <span>to open</span>
          </span>
          <span className="docs-search__hint">
            <Kbd name="esc" />
            <span>to close</span>
          </span>
        </div>

        <p className="docs-search__sr" role="status" aria-live="polite">
          {tokens.length ? (flat.length ? `${flat.length} result${flat.length === 1 ? '' : 's'}` : 'No results') : ''}
        </p>
      </div>
    </div>
  )
}
