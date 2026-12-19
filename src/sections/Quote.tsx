import './Quote.css'

export function Quote() {
  return (
    <section className="quote">
      <span className="quote__mark" aria-hidden="true">“</span>
      <blockquote className="quote__text">
        Keep the interface <span className="quote__em">calm</span> so learners can focus on learning. Every
        pattern earns its place by helping someone start, continue or finish a path.
      </blockquote>
    </section>
  )
}
