import { useState } from 'react'
import { Button } from '../components/Button'
import chevron from '../assets/faq/chevron-down.svg'
import chevronLight from '../assets/faq/chevron-down-light.svg'
import { ThemedImg } from '../components/ThemedImg'
import './Faq.css'
import { DOCS } from '../docs/paths'

const faqs = [
  {
    q: 'What is the Matr Studio Design System?',
    a: 'The Figma library behind Matr Studio: foundations, components, patterns and templates, with a docs site that explains every page.',
  },
  { q: 'Is it free?', a: 'Yes. The Figma file and the docs are free, with free updates in every release.' },
  { q: 'Does it support light and dark mode?', a: 'Yes. Every component reads its colour from a theme variable, so switching modes takes one click.' },
  { q: 'Is there code to go with it?', a: 'The docs site documents each component and token so developers can build from the same source of truth.' },
  { q: 'How do I get updates?', a: 'Duplicate the library from Figma and accept updates when we publish a release, or subscribe to the release notes.' },
  { q: 'Can I request a component?', a: 'Absolutely. Use the Request a component button in the footer and tell us what is missing.' },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="faq__row container">
        <div className="faq__heading">
          <h2 className="faq__title" id="faq-title">FAQs</h2>
          <p className="faq__sub">Questions you might have before you open the file.</p>
          <Button variant="secondary" size="sm" className="btn--44" href={DOCS.introduction}>Read the docs</Button>
        </div>
        <div className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="faq__item">
                <h3 className="faq__q">
                  <button
                    type="button"
                    className="faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="faq__question">{item.q}</span>
                    <ThemedImg className="faq__chevron" dark={chevron} light={chevronLight} width={20} height={20} />
                  </button>
                </h3>
                <div
                  className="faq__panel"
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  hidden={!isOpen}
                >
                  <p className="faq__answer">{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
