import { useId } from 'react'
import type { ReactNode } from 'react'
import './ChkGroup.css'

interface ChkGroupProps {
  /** Group heading (Figma "Label Text", e.g. "Menu Header"). */
  label?: string
  /** Small helper line under the options (Figma "Hint Text"). */
  hint?: string
  /** Stack the options (default) or lay them out in a row. */
  direction?: 'vertical' | 'horizontal'
  /** Group role: checkboxes use "group", radios use "radiogroup". */
  role?: 'group' | 'radiogroup'
  children: ReactNode
}

/**
 * Heading + a slot of options + hint. Shared by CheckboxGroup and RadioGroup (the Figma components are identical
 * apart from what goes in the slot), so the radio page imports it too.
 */
export function ChkGroup({ label, hint, direction = 'vertical', role = 'group', children }: ChkGroupProps) {
  const uid = useId()
  const labelId = `${uid}-label`
  const hintId = `${uid}-hint`
  return (
    <div
      className="chkgroup"
      role={role}
      aria-labelledby={label ? labelId : undefined}
      aria-describedby={hint ? hintId : undefined}
    >
      {label && (
        <p className="chkgroup__label" id={labelId}>
          {label}
        </p>
      )}
      <div className={`chkgroup__slot chkgroup__slot--${direction}`}>{children}</div>
      {hint && (
        <p className="chkgroup__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  )
}
