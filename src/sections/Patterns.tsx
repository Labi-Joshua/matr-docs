import type { CSSProperties } from 'react'
import { ThemedImg } from '../components/ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import { FeatureRow } from './FeatureRow'
import cover from '../assets/patterns/cover.webp'
import star from '../assets/patterns/star.svg'
import starLight from '../assets/patterns/star-light.svg'
import bookOpen from '../assets/patterns/book-open.svg'
import bookOpenLight from '../assets/patterns/book-open-light.svg'
import clock from '../assets/patterns/clock.svg'
import clockLight from '../assets/patterns/clock-light.svg'
import check from '../assets/patterns/check.svg'
import circlePlay from '../assets/patterns/circle-play.svg'
import circlePlayLight from '../assets/patterns/circle-play-light.svg'
import typeIcon from '../assets/patterns/type-icon.svg'
import typeIconLight from '../assets/patterns/type-icon-light.svg'
import arrowLeft from '../assets/patterns/arrow-left.svg'
import arrowLeftLight from '../assets/patterns/arrow-left-light.svg'
import './Patterns.css'
import { DOCS } from '../docs/paths'

type LessonState = 'done' | 'current' | 'todo'
const lessons: { title: string; meta: string; video: boolean; state: LessonState }[] = [
  { title: 'What product designers actually do', meta: 'Video · 12 min', video: true, state: 'done' },
  { title: 'Framing the problem', meta: 'Article · 10 min read', video: false, state: 'done' },
  { title: 'Talking to users', meta: 'Video · 18 min', video: true, state: 'done' },
  { title: 'Turning research into insights', meta: 'Article · 8 min read', video: false, state: 'current' },
  { title: 'Mapping user flows', meta: 'Video · 15 min', video: true, state: 'todo' },
  { title: 'Sketching ideas fast', meta: 'Video · 11 min', video: true, state: 'todo' },
  { title: 'Wireframes that answer questions', meta: 'Article · 9 min read', video: false, state: 'todo' },
  { title: 'From wireframe to prototype', meta: 'Video · 22 min', video: true, state: 'todo' },
  { title: 'Testing with five users', meta: 'Article · 7 min read', video: false, state: 'todo' },
  { title: 'Shipping and measuring', meta: 'Video · 16 min', video: true, state: 'todo' },
]

function PathCard() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <div ref={ref} className={`pcard${playing ? ' is-playing' : ''}`}>
      <div className="pcard__cover"><img loading="lazy" decoding="async" src={cover} alt="" /></div>
      <span className="pcard__star"><ThemedImg dark={star} light={starLight} alt="" width={16} height={16} /></span>
      <div className="pcard__bar"><span /></div>
      <div className="pcard__body">
        <div className="pcard__badges">
          <span className="pcard__badge pcard__badge--green">Beginner</span>
          <span className="pcard__badge pcard__badge--orange"><i />Lesson 3 of 12 · 25%</span>
        </div>
        <p className="pcard__title">UI/UX Design Foundations</p>
        <p className="pcard__desc">Go from layout basics to a tested prototype using free videos and articles.</p>
        <div className="pcard__meta">
          <span><ThemedImg dark={bookOpen} light={bookOpenLight} alt="" width={12} height={12} />12 lessons</span>
          <span><ThemedImg dark={clock} light={clockLight} alt="" width={12} height={12} />8 hrs</span>
        </div>
      </div>
    </div>
  )
}

function LessonOutline() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <div ref={ref} className={`outline${playing ? ' is-playing' : ''}`}>
      <div className="outline__header">
        <p className="outline__title">Product Design Essentials</p>
        <p className="outline__sub">3 of 10 lessons done · 30%</p>
        <div className="outline__bar"><span /></div>
      </div>
      <div className="outline__lessons">
        {lessons.map((l, i) => (
          <div key={l.title} className={`lrow lrow--${l.state}`} style={{ '--i': i } as CSSProperties}>
            <span className="lrow__num">
              {l.state === 'done' ? <img loading="lazy" decoding="async" src={check} alt="" width={8} height={8} /> : i + 1}
            </span>
            <div className="lrow__text">
              <p className="lrow__title">{l.title}</p>
              <p className="lrow__meta"><ThemedImg dark={l.video ? circlePlay : typeIcon} light={l.video ? circlePlayLight : typeIconLight} alt="" width={7} height={7} />{l.meta}</p>
            </div>
          </div>
        ))}
      </div>
      <span className="outline__back"><ThemedImg dark={arrowLeft} light={arrowLeftLight} alt="" width={9} height={9} />Path overview</span>
    </div>
  )
}

export function Patterns() {
  return (
    <FeatureRow
      className="patterns"
      title="Design screens in minutes, not weeks, with ready-made Matr Studio patterns."
      body="No more starting from a blank frame. The patterns hold every part a learner touches, from the app shell to the lesson page and the completion moment."
      bullets={[
        { value: '35+', label: 'pattern components across App Shell, Onboarding & Auth and Learning Paths' },
        { value: '3', label: 'breakpoints: desktop, tablet and full-screen mobile web' },
        { value: 'Free', label: 'updates in every release' },
      ]}
      cta="Explore patterns"
      ctaHref={DOCS.patterns}
      visual={<><PathCard /><LessonOutline /></>}
    />
  )
}
