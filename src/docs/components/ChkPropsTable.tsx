import './BrandPropsTable.css'

export interface ChkProp {
  name: string
  values: string
  defaultValue: string
}

/**
 * "Figma properties" table (same look as the shared DocPropsTable). Figma's tables repeat property names (for example
 * "Label" and "Sub Label" appear twice for the checkbox), so rows are keyed by position instead of by name.
 */
export function ChkPropsTable({ props }: { props: ChkProp[] }) {
  return (
    <>
      <p className="bprops__label">Figma properties</p>
      <div className="bprops" role="table" aria-label="Figma properties">
        <div className="bprops__row bprops__row--head" role="row">
          <span role="columnheader" className="bprops__cell bprops__cell--name">Property</span>
          <span role="columnheader" className="bprops__cell bprops__cell--values">Values</span>
          <span role="columnheader" className="bprops__cell bprops__cell--default">Default</span>
        </div>
        {props.map((p, i) => (
          <div className="bprops__row" role="row" key={`${p.name}-${i}`}>
            <span role="cell" className="bprops__cell bprops__cell--name">
              <code className="bprops__code">{p.name}</code>
            </span>
            <span role="cell" className="bprops__cell bprops__cell--values">{p.values}</span>
            <span role="cell" className="bprops__cell bprops__cell--default">{p.defaultValue}</span>
          </div>
        ))}
      </div>
    </>
  )
}
