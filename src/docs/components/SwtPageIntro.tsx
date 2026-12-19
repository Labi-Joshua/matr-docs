import './SwtPageIntro.css'

interface SwtPageIntroProps {
  /** Sidebar group, e.g. "Actions & Forms" */
  eyebrow: string
  title: string
  lede: string
  /** Small facts under the lede, e.g. ["2 components", "82 variants", "Light & dark"] */
  chips: string[]
}

/** Figma component-page intro: orange eyebrow, H1, lede and the row of fact badges (Figma "Intro" + "Meta"). */
export function SwtPageIntro({ eyebrow, title, lede, chips }: SwtPageIntroProps) {
  return (
    <header className="docs-intro">
      <span className="docs-eyebrow">{eyebrow}</span>
      <h1 className="docs-h1">{title}</h1>
      <p className="docs-lede">{lede}</p>
      <ul className="swt-meta" aria-label="At a glance">
        {chips.map((c) => (
          <li className="swt-meta__chip" key={c}>{c}</li>
        ))}
      </ul>
    </header>
  )
}
