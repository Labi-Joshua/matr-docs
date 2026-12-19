import { useRef } from 'react'
import search from '../../assets/dark-mode/app/search.svg'
import { AshIcon } from './AshIcon'
import './AshSearchField.css'

interface AshSearchFieldProps {
  /** Field on desktop, Compact (icon only) on tablet and phone. */
  variant?: 'field' | 'compact'
  placeholder?: string
  /** Show the ⌘K hint (Field only). */
  shortcut?: boolean
  onSearchClick?: () => void
}

/** Top-bar search (Figma "Search Field"). The Field is a real search input; pressing ⌘K / Ctrl+K while it is focused-in-page focuses it. */
export function AshSearchField({ variant = 'field', placeholder = 'Search paths and resources', shortcut = true, onSearchClick }: AshSearchFieldProps) {
  const input = useRef<HTMLInputElement>(null)
  if (variant === 'compact') {
    return (
      <button type="button" className="ash ash-search ash-search--compact" aria-label="Search" onClick={onSearchClick}>
        <AshIcon src={search} size={20} />
      </button>
    )
  }
  return (
    <label className="ash ash-search" onClick={() => input.current?.focus()}>
      <AshIcon src={search} size={18} />
      <input ref={input} className="ash-search__input" type="search" placeholder={placeholder} aria-label={placeholder} />
      {shortcut && <kbd className="ash-search__kbd">⌘K</kbd>}
    </label>
  )
}
