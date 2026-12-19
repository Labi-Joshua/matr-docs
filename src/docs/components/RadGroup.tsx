import { useId, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ChkGroup } from './ChkGroup'
import { RadGroupContext } from './radContext'

interface RadGroupProps {
  /** Group heading (Figma "Label Text"). */
  label?: string
  /** Helper line under the options (Figma "Hint Text"). */
  hint?: string
  direction?: 'vertical' | 'horizontal'
  /** Controlled selected value. Leave undefined for an uncontrolled group. */
  value?: string | null
  defaultValue?: string | null
  onChange?: (value: string) => void
  children: ReactNode
}

/**
 * A set of mutually exclusive radios. All radios inside share one `name`, so the browser provides the standard radio
 * behaviour: a single tab stop on the selected option (roving focus) and arrow keys that move and select.
 */
export function RadGroup({ label, hint, direction = 'vertical', value, defaultValue = null, onChange, children }: RadGroupProps) {
  const name = useId()
  const [inner, setInner] = useState<string | null>(defaultValue)
  const current = value === undefined ? inner : value
  const state = useMemo(
    () => ({
      name,
      value: current,
      onChange: (v: string) => {
        setInner(v)
        onChange?.(v)
      },
    }),
    [name, current, onChange],
  )
  return (
    <RadGroupContext.Provider value={state}>
      <ChkGroup label={label} hint={hint} direction={direction} role="radiogroup">
        {children}
      </ChkGroup>
    </RadGroupContext.Provider>
  )
}
