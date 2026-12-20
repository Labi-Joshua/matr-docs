import { ScrollFill } from '../components/ScrollFill'
import './Quote.css'

// Figma "Quote" 193:18722 (desktop) / 195:10158 (mobile): one statement in three drawn lines, the first in full colour,
// the other two in text-tertiary. Each line is its own block so mobile wraps them separately, as in Figma.
export function Quote() {
  return (
    <section className="calm">
      <div className="calm__inner">
        <ScrollFill
          as="p"
          className="calm__text"
          lineClassName="calm__line"
          lines={[
            { text: 'Calm screens help people learn.' },
            { text: 'Every pattern earns its place by helping', className: 'calm__line--dim' },
            { text: 'someone start, continue or finish a path.', className: 'calm__line--dim' },
          ]}
        />
      </div>
    </section>
  )
}
