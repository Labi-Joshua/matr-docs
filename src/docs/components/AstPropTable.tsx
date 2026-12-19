import type { AstProp } from '../pages/foundations/assets.data'
import './AstPropTable.css'

/** "Figma properties" label + table (Figma: Docs / Prop Row ×N). Stacks into labelled rows on narrow screens. */
export function AstPropTable({ props, label = 'Figma properties' }: { props: AstProp[]; label?: string }) {
  return (
    <>
      <p className="ast-proplabel">{label}</p>
      <div className="ast-props" role="table" aria-label={label}>
        <div className="ast-props__row ast-props__row--head" role="row">
          <span className="ast-props__cell ast-props__cell--prop" role="columnheader">Property</span>
          <span className="ast-props__cell ast-props__cell--values" role="columnheader">Values</span>
          <span className="ast-props__cell ast-props__cell--default" role="columnheader">Default</span>
        </div>
        {props.map((p) => (
          <div key={p.name} className="ast-props__row" role="row">
            <span className="ast-props__cell ast-props__cell--prop" role="cell">
              <code className="ast-props__code">{p.name}</code>
            </span>
            <span className="ast-props__cell ast-props__cell--values" role="cell" data-label="Values">
              {p.values}
            </span>
            <span className="ast-props__cell ast-props__cell--default" role="cell" data-label="Default">
              {p.def}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}
