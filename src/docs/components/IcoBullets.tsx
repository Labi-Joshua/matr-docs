import './IcoBullets.css'

/** Plain bulleted list used by the Icons and Logo pages (Figma "Using icons" / "Usage"): small tertiary bullet, 16/28 text. */
export function IcoBullets({ items }: { items: string[] }) {
  return (
    <ul className="ico-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
