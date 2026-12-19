import './InpMeta.css'

/** The small summary chips under a component page's title (e.g. "5 components", "31 variants", "Light & dark"). */
export function InpMeta({ items }: { items: string[] }) {
  return (
    <ul className="inpmeta" aria-label="Summary">
      {items.map((item) => (
        <li key={item} className="inpmeta__chip">
          {item}
        </li>
      ))}
    </ul>
  )
}
