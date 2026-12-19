import './ChkMeta.css'

/** The row of small chips under a component page's lead ("3 components", "99 variants", "Light & dark"). */
export function ChkMeta({ items }: { items: string[] }) {
  return (
    <ul className="chkmeta" aria-label="About this component">
      {items.map((item) => (
        <li key={item} className="chkmeta__chip">
          {item}
        </li>
      ))}
    </ul>
  )
}
