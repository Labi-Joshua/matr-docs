import graduationCap from '../assets/who/graduation-cap.svg'
import component from '../assets/who/component.svg'
import fileText from '../assets/who/file-text.svg'
import sparkles from '../assets/who/sparkles.svg'
import './WhoItsFor.css'

const personas = [
  { icon: graduationCap, title: 'Designers', text: 'Design flows from real patterns, not blank frames.' },
  { icon: component, title: 'Developers', text: 'Read the same names in Figma, docs and code.' },
  { icon: fileText, title: 'Product & content', text: 'Plan screens with the copy patterns already in place.' },
  { icon: sparkles, title: 'Brand & marketing', text: 'Emails, share cards and pages that stay on-brand.' },
]

const benefits = [
  {
    title: 'Design faster and build with clarity',
    text: 'Stop rebuilding the basics. Start from components and patterns that already work in light and dark mode.',
  },
  {
    title: 'Ship sooner, hand off cleaner',
    text: 'Properties, tokens and states are named the same everywhere, so handoff is a link, not a meeting.',
  },
]

export function WhoItsFor() {
  return (
    <section className="who">
      <div className="who__inner container">
        <div className="who__heading">
          <h2 className="who__title">Made for people who care about speed and quality</h2>
          <p className="who__sub">
            Speed and quality can go hand in hand. The system exists so nobody rebuilds the same screens, styles or
            flows twice.
          </p>
        </div>
        <div className="who__personas">
          {personas.map((p) => (
            <div key={p.title} className="who__persona">
              <span className="who__icon">
                <img loading="lazy" decoding="async" src={p.icon} alt="" width={20} height={20} />
              </span>
              <h3 className="who__persona-title">{p.title}</h3>
              <p className="who__persona-text">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="who__benefits">
          {benefits.map((b) => (
            <div key={b.title} className="who__benefit">
              <h3 className="who__benefit-title">{b.title}</h3>
              <p className="who__benefit-text">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
