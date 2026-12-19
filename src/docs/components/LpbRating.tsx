import { useId, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { LpbIcon } from './LpbIcon'
import './LpbRating.css'

export interface LpbRatingProps {
  /** Starting value, 0 (empty) to 5. */
  defaultValue?: 0 | 1 | 2 | 3 | 4 | 5
  /** Called with the new value (1 to 5) when someone rates. */
  onChange?: (value: number) => void
  /** Accessible name of the group. */
  label?: string
  size?: number
}

/** Five-star rating input (Figma "Rating"). Value 0 is the empty state before someone rates a path. */
export function LpbRating({ defaultValue = 0, onChange, label = 'Rate this path', size = 24 }: LpbRatingProps) {
  const uid = useId()
  const [value, setValue] = useState<number>(defaultValue)
  const [hover, setHover] = useState(0)
  const shown = hover || value

  const set = (v: number) => {
    setValue(v)
    onChange?.(v)
    document.getElementById(`${uid}-${v}`)?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      set(Math.min(5, value + 1))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      set(Math.max(1, value - 1))
    }
  }

  return (
    <div className="lpb-rating" role="radiogroup" aria-label={label} onMouseLeave={() => setHover(0)} onKeyDown={onKeyDown}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          id={`${uid}-${n}`}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} ${n === 1 ? 'star' : 'stars'}`}
          tabIndex={value === n || (value === 0 && n === 1) ? 0 : -1}
          className={`lpb-rating__star${n <= shown ? ' is-on' : ''}`}
          onMouseEnter={() => setHover(n)}
          onClick={() => set(n)}
        >
          <LpbIcon name="star" size={size} filled={n <= shown} />
        </button>
      ))}
    </div>
  )
}
