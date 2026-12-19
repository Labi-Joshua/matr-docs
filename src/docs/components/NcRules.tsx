import './NcRules.css'

export interface NcRule {
  /** Short rule name shown in the left column (semibold). */
  name: string
  /** What the rule says (secondary text). */
  text: string
}

/**
 * Bordered "rules" table used on the Naming Conventions page (Figma "Rules": 16px-radius soft border, rows with a 180px
 * name column and a flexible description, 16px padding, soft dividers). Rendered as a description list so each name is
 * programmatically tied to its explanation; on narrow screens the name stacks above the description.
 */
export function NcRules({ rules, label }: { rules: NcRule[]; label: string }) {
  return (
    <dl className="nc-rules" aria-label={label}>
      {rules.map((r) => (
        <div key={r.name} className="nc-rules__row">
          <dt className="nc-rules__name">{r.name}</dt>
          <dd className="nc-rules__text">{r.text}</dd>
        </div>
      ))}
    </dl>
  )
}
