import { Button } from '../components/Button'
import figmaWhite from '../assets/icons/figma-white.svg'
import './BuiltToHelp.css'
import { FIGMA_FILE_URL } from '../docs/paths'

const stats = [
  { value: '68', label: 'Documented pages, from tokens to templates' },
  { value: '169+', label: 'Theme colour variables, each with a light and dark value' },
  { value: '1,565+', label: 'Line icons, plus logos, flags and file icons' },
]

export function BuiltToHelp() {
  return (
    <section className="built container">
      <div className="built__header">
        <div className="built__copy">
          <h2 className="built__title">Built to help you save time, effort and guesswork</h2>
          <p className="built__sub">
            Designers, developers and writers use the same library to cut design time, speed up handoffs and
            skip repetitive work, without starting from scratch.
          </p>
        </div>
        <Button variant="primary" href={FIGMA_FILE_URL} icon={figmaWhite}>Preview on Figma</Button>
      </div>
      <div className="built__stats">
        {stats.map((s) => (
          <div key={s.value} className="stat">
            <p className="stat__value">{s.value}</p>
            <p className="stat__label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
