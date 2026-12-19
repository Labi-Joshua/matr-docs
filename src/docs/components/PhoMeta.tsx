import './PhoMeta.css'

/** The row of small count badges under a component page's title ("1 component", "4 variants", "Light & dark"). */
export function PhoMeta({ items }: { items: string[] }) {
  return (
    <ul className="pho-meta" aria-label="Summary">
      {items.map((t) => (
        <li key={t} className="pho-meta__badge">
          {t}
        </li>
      ))}
    </ul>
  )
}
