import './SelIntro.css'

interface SelIntroProps {
  eyebrow?: string
  title: string
  lede: string
  /** Meta badges under the lede, e.g. ["2 components", "9 variants", "Light & dark"]. */
  chips: string[]
}

/** Component-page intro (Figma "Intro"): eyebrow, title, lead and the meta badges row. */
export function SelIntro({ eyebrow = 'Actions & Forms', title, lede, chips }: SelIntroProps) {
  return (
    <header className="docs-intro">
      <span className="docs-eyebrow">{eyebrow}</span>
      <h1 className="docs-h1">{title}</h1>
      <p className="docs-lede">{lede}</p>
      <ul className="sel-meta" aria-label="At a glance">
        {chips.map((c) => (
          <li key={c} className="sel-meta__badge">
            {c}
          </li>
        ))}
      </ul>
    </header>
  )
}
