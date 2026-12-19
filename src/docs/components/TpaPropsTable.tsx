import './BrandPropsTable.css'

export interface TpaProp {
  name: string
  values: string
  defaultValue: string
}

/** Figma "Figma properties" table (Property / Values / Default). The page supplies the h2 heading, so no caption here. */
export function TpaPropsTable({ props }: { props: TpaProp[] }) {
  return (
    <div className="bprops" role="table" aria-label="Figma properties">
      <div className="bprops__row bprops__row--head" role="row">
        <span role="columnheader" className="bprops__cell bprops__cell--name">Property</span>
        <span role="columnheader" className="bprops__cell bprops__cell--values">Values</span>
        <span role="columnheader" className="bprops__cell bprops__cell--default">Default</span>
      </div>
      {props.map((p) => (
        <div className="bprops__row" role="row" key={p.name}>
          <span role="cell" className="bprops__cell bprops__cell--name">
            <code className="bprops__code">{p.name}</code>
          </span>
          <span role="cell" className="bprops__cell bprops__cell--values">{p.values}</span>
          <span role="cell" className="bprops__cell bprops__cell--default">{p.defaultValue}</span>
        </div>
      ))}
    </div>
  )
}
