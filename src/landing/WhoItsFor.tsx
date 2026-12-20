import graduationCap from '../assets/who/graduation-cap.svg'
import component from '../assets/who/component.svg'
import sparkles from '../assets/who/sparkles.svg'
import avatar from '../assets/landing/who/avatar.webp'
import { Link } from '../components/Link'
import { ScrollFill } from '../components/ScrollFill'
import { DOCS } from '../docs/paths'
import './WhoItsFor.css'

// "Speed or quality?" (Figma 193:19146 dark / 146:6427 light / 195:10582 mobile).
// The persona cards have an intentionally empty middle in the design (reserved for artwork), so they stay plain.
const personas = [
  { icon: graduationCap, title: 'Designers', text: 'Start from real patterns, not blank frames.' },
  { icon: component, title: 'Developers', text: 'Same names in Figma, docs and code.' },
  { icon: sparkles, title: 'Brand & marketing', text: 'Emails, share cards and pages that stay on-brand.' },
]

export function WhoItsFor() {
  return (
    <section className="lp-who">
      <div className="lp-who__heading">
        <h2 className="lp-who__title">
          <span>Speed or quality?</span> <span>You get both.</span>
        </h2>
        <Link className="lp-pill" to={DOCS.introduction}>Read the docs</Link>
      </div>

      <div className="lp-who__personas">
        {personas.map((p) => (
          <article key={p.title} className="lp-who__card">
            <div className="lp-who__top">
              <span className="lp-who__icon"><img src={p.icon} alt="" width={30} height={30} loading="lazy" decoding="async" /></span>
              <h3 className="lp-who__name">{p.title}</h3>
            </div>
            <p className="lp-who__copy">{p.text}</p>
          </article>
        ))}
      </div>

      <figure className="lp-who__quote">
        <div className="lp-who__quote-text">
          <span className="lp-who__mark" aria-hidden="true">“</span>
          <ScrollFill
            as="blockquote"
            lines={[{ text: 'Stop rebuilding the basics. Everything is named the same everywhere, so handoff is a link, not a meeting.' }]}
          />
        </div>
        <figcaption className="lp-who__author">
          <img className="lp-who__avatar" src={avatar} alt="" width={56} height={56} loading="lazy" decoding="async" />
          <span className="lp-who__who">
            <span className="lp-who__author-name">Owolabi Joshua</span>
            <span className="lp-who__author-role">Designer, Matr Studio</span>
          </span>
        </figcaption>
      </figure>
    </section>
  )
}
