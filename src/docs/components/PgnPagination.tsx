import { useId } from 'react'
import type { ReactNode } from 'react'
import './PgnPagination.css'

export type PgnVariant = 'button-group' | 'simple' | 'square-buttons' | 'table-footer' | 'table-footer-advanced'

export interface PgnPaginationProps {
  /** Visual style. */
  variant?: PgnVariant
  /** Compact layout for phones: Previous, the counter (or "Page x of y"), Next. */
  mobile?: boolean
  /** Current page, starting at 1. */
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  /** Used by the data counter ("1-50 of 200"). */
  totalItems?: number
  pageSize?: number
  /** Show the "1-50 of 200" counter. */
  totalDataCounter?: boolean
  /** Show the list of page numbers. */
  listView?: boolean
  /** Show first-page and last-page buttons. */
  firstLastButton?: boolean
  /** Show a "Go to page" field. */
  goToPage?: boolean
  className?: string
}

/** Pages to show: all of them when there are few, otherwise the first three, the last three, or a window around the current page. */
function pageItems(page: number, total: number): (number | 'gap')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (page <= 3 || page >= total - 2) return [1, 2, 3, 'gap', total - 2, total - 1, total]
  return [1, 'gap', page - 1, page, page + 1, 'gap', total]
}

const Icon = ({ children, size = 20 }: { children: ReactNode; size?: number }) => (
  <svg className="pgn__icon" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    {children}
  </svg>
)
const stroke = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const ArrowLeft = () => (
  <Icon>
    <path d="M16 10H4M9 5l-5 5 5 5" {...stroke} />
  </Icon>
)
const ArrowRight = () => (
  <Icon>
    <path d="M4 10h12M11 5l5 5-5 5" {...stroke} />
  </Icon>
)
const ChevronLeft = () => (
  <Icon>
    <path d="M12 5l-5 5 5 5" {...stroke} />
  </Icon>
)
const ChevronRight = () => (
  <Icon>
    <path d="M8 5l5 5-5 5" {...stroke} />
  </Icon>
)
const ChevronsLeft = () => (
  <Icon>
    <path d="M10 5l-5 5 5 5M15 5l-5 5 5 5" {...stroke} />
  </Icon>
)
const ChevronsRight = () => (
  <Icon>
    <path d="M5 5l5 5-5 5M10 5l5 5-5 5" {...stroke} />
  </Icon>
)

/** Page navigation: button group, simple, square buttons and two table footers, each with a mobile layout. */
export function PgnPagination({
  variant = 'button-group',
  mobile = false,
  page,
  totalPages,
  onPageChange,
  totalItems = totalPages * 10,
  pageSize = 10,
  totalDataCounter = true,
  listView = true,
  firstLastButton = false,
  goToPage = false,
  className = '',
}: PgnPaginationProps) {
  const uid = useId()
  const go = (p: number) => onPageChange(Math.min(Math.max(1, p), totalPages))
  const atStart = page <= 1
  const atEnd = page >= totalPages
  const from = Math.min((page - 1) * pageSize + 1, totalItems)
  const to = Math.min(page * pageSize, totalItems)
  const counter = `${from}-${to} of ${totalItems}`

  const prev = (label: string, iconOnly = false) => (
    <button type="button" className="pgn__btn pgn__btn--nav" disabled={atStart} onClick={() => go(page - 1)} aria-label="Previous page">
      {variant === 'button-group' && !mobile ? <ArrowLeft /> : <ChevronLeft />}
      {!iconOnly && <span>{label}</span>}
    </button>
  )
  const next = (label: string, iconOnly = false) => (
    <button type="button" className="pgn__btn pgn__btn--nav" disabled={atEnd} onClick={() => go(page + 1)} aria-label="Next page">
      {!iconOnly && <span>{label}</span>}
      {variant === 'button-group' && !mobile ? <ArrowRight /> : <ChevronRight />}
    </button>
  )
  const first = firstLastButton && (
    <button type="button" className="pgn__btn pgn__btn--icon" disabled={atStart} onClick={() => go(1)} aria-label="First page">
      <ChevronsLeft />
    </button>
  )
  const last = firstLastButton && (
    <button type="button" className="pgn__btn pgn__btn--icon" disabled={atEnd} onClick={() => go(totalPages)} aria-label="Last page">
      <ChevronsRight />
    </button>
  )

  const numbers = (
    <>
      {pageItems(page, totalPages).map((item, i) =>
        item === 'gap' ? (
          <span key={`gap-${i}`} className="pgn__num pgn__num--gap" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={`pgn__num${item === page ? ' is-current' : ''}`}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            onClick={() => go(item)}
          >
            {item}
          </button>
        ),
      )}
    </>
  )

  const goField = goToPage && (
    <label className="pgn__go">
      <span>Go to page</span>
      <input
        className="pgn__go-input"
        type="number"
        min={1}
        max={totalPages}
        inputMode="numeric"
        placeholder={String(page)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            const v = Number((e.target as HTMLInputElement).value)
            if (v) go(v)
            ;(e.target as HTMLInputElement).value = ''
          }
        }}
      />
    </label>
  )

  // ---- mobile: Previous · counter · Next ----
  if (mobile) {
    return (
      <nav className={`pgn pgn--mobile ${className}`} aria-label="Pagination">
        {prev('Previous')}
        <span className="pgn__counter" aria-live="polite">
          {totalDataCounter ? counter : `Page ${page} of ${totalPages}`}
        </span>
        {next('Next')}
      </nav>
    )
  }

  if (variant === 'table-footer' || variant === 'table-footer-advanced') {
    return (
      <nav className={`pgn pgn--footer ${className}`} aria-label="Pagination">
        <div className="pgn__footer-left">
          {totalDataCounter && (
            <span className="pgn__counter" aria-live="polite">
              {counter}
            </span>
          )}
          {variant === 'table-footer-advanced' && goField}
        </div>
        <div className="pgn__footer-right">
          {variant === 'table-footer-advanced' && listView && <div className="pgn__squares" role="group" aria-label={`Pages (${uid})`}>{numbers}</div>}
          <div className="pgn__footer-actions">
            {first}
            {prev('Previous')}
            {next('Next')}
            {last}
          </div>
        </div>
      </nav>
    )
  }

  if (variant === 'simple') {
    return (
      <nav className={`pgn pgn--simple ${className}`} aria-label="Pagination">
        {prev('Previous')}
        {listView && <div className="pgn__simple-list">{numbers}</div>}
        {totalDataCounter && !listView && <span className="pgn__counter">{counter}</span>}
        {next('Next')}
      </nav>
    )
  }

  if (variant === 'square-buttons') {
    return (
      <nav className={`pgn pgn--squares ${className}`} aria-label="Pagination">
        {first}
        {prev('Previous', true)}
        {listView && <div className="pgn__squares">{numbers}</div>}
        {next('Next', true)}
        {last}
        {totalDataCounter && <span className="pgn__counter">{counter}</span>}
        {goField}
      </nav>
    )
  }

  // button-group (default)
  return (
    <nav className={`pgn pgn--group ${className}`} aria-label="Pagination">
      <div className="pgn__group">
        {first}
        {prev('Previous')}
        {listView && <div className="pgn__numbers">{numbers}</div>}
        {next('Next')}
        {last}
      </div>
      {totalDataCounter && <span className="pgn__counter">{counter}</span>}
      {goField}
    </nav>
  )
}
