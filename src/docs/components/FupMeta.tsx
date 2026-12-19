import './FupMeta.css'

/** Small chips under a component page's lead ("4 components", "22 variants", "Light & dark"). */
export function FupMeta({ items }: { items: string[] }) {
  return (
    <ul className="fupmeta" aria-label="About this component">
      {items.map((item) => (
        <li key={item} className="fupmeta__chip">
          {item}
        </li>
      ))}
    </ul>
  )
}
