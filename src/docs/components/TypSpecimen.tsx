import './TypSpecimen.css'

interface TypSpecimenProps {
  /** Big sample glyphs, e.g. "Aa". */
  glyphs: string
  /** Typeface name. */
  name: string
  /** Alphabet lines shown under the name. */
  lines: string[]
}

/**
 * Typeface specimen card (Figma "Specimen" 45:5119): 24px-radius card on fill1 with a 96px SemiBold "Aa", the typeface
 * name (20/28 Medium) and its alphabet lines (14/20 secondary). Wraps on narrow screens instead of overflowing.
 */
export function TypSpecimen({ glyphs, name, lines }: TypSpecimenProps) {
  return (
    <figure className="typ-specimen" aria-label={`${name} typeface specimen`}>
      <span className="typ-specimen__glyphs" aria-hidden="true">{glyphs}</span>
      <div className="typ-specimen__info">
        <p className="typ-specimen__name">{name}</p>
        {lines.map((l) => (
          <p key={l} className="typ-specimen__line">{l}</p>
        ))}
      </div>
    </figure>
  )
}
