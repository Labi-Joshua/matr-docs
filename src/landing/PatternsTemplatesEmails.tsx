import type { CSSProperties, ReactNode } from 'react'
import { ThemedImg } from '../components/ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import cover from '../assets/patterns/cover.webp'
import star from '../assets/patterns/star.svg'
import starLight from '../assets/patterns/star-light.svg'
import bookOpen from '../assets/patterns/book-open.svg'
import bookOpenLight from '../assets/patterns/book-open-light.svg'
import clock from '../assets/patterns/clock.svg'
import clockLight from '../assets/patterns/clock-light.svg'
import checkGreen from '../assets/patterns/check.svg'
import circlePlay from '../assets/patterns/circle-play.svg'
import circlePlayLight from '../assets/patterns/circle-play-light.svg'
import typeIcon from '../assets/patterns/type-icon.svg'
import typeIconLight from '../assets/patterns/type-icon-light.svg'
import arrowLeft from '../assets/patterns/arrow-left.svg'
import arrowLeftLight from '../assets/patterns/arrow-left-light.svg'
import sparkles from '../assets/icons/sparkles.svg'
import sparklesLight from '../assets/icons/sparkles-light.svg'
import dividerDashed from '../assets/icons/divider-dashed.svg'
import dividerDashedLight from '../assets/icons/divider-dashed-light.svg'
import chevronDown from '../assets/icons/chevron-down.svg'
import chevronDownLight from '../assets/icons/chevron-down-light.svg'
import wordmark from '../assets/brand/wordmark-sm.svg'
import wordmarkLight from '../assets/brand/wordmark-sm-light.svg'
import dividerSm from '../assets/brand/divider-sm.svg'
import dividerSmLight from '../assets/brand/divider-sm-light.svg'
import iconRoute from '../assets/landing/icons/icon-route.svg'
import iconFileText from '../assets/landing/icons/icon-file-text.svg'
import iconSparkles from '../assets/landing/icons/icon-sparkles.svg'
import iconCheck from '../assets/landing/icons/icon-check.svg'
import './PatternsTemplatesEmails.css'

// Figma "Patterns, templates & emails" 193:18477 (desktop 1920) / 195:9913 (mobile 390): a centred heading over three
// cards. The mock UI inside each card is drawn at the desktop pixel sizes and scaled with --k (1 desktop, .85 mobile).

/** A glyph painted with the current text colour, so one SVG serves both themes. */
function Icon({ src, size }: { src: string; size: number }) {
  return <i className="ptm-icon" style={{ '--icon': `url("${src}")`, width: size, height: size } as CSSProperties} aria-hidden="true" />
}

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
  return (
    <div className="ptm-mock ptm-path">
      <div className="ptm-path__cover"><img loading="lazy" decoding="async" src={cover} alt="" /></div>
      <span className="ptm-path__star"><ThemedImg dark={star} light={starLight} alt="" width={12} height={12} /></span>
      <div className="ptm-path__bar"><span /></div>
      <div className="ptm-path__body">
        <div className="ptm-path__badges">
          <span className="ptm-badge ptm-badge--green">Beginner</span>
          <span className="ptm-badge ptm-badge--orange"><i />Lesson 3 of 12 · 25%</span>
        </div>
        <p className="ptm-path__title">UI/UX Design Foundations</p>
        <p className="ptm-path__desc">Go from layout basics to a tested prototype using free videos and articles.</p>
        <div className="ptm-path__meta">
          <span><ThemedImg dark={bookOpen} light={bookOpenLight} alt="" width={9} height={9} />12 lessons</span>
          <span><ThemedImg dark={clock} light={clockLight} alt="" width={9} height={9} />8 hrs</span>
        </div>
      </div>
    </div>
  )
}

function LessonOutline() {
  return (
    <div className="ptm-mock ptm-outline">
      <div className="ptm-outline__header">
        <p className="ptm-outline__title">Product Design Essentials</p>
        <p className="ptm-outline__sub">3 of 10 lessons done · 30%</p>
        <div className="ptm-outline__bar"><span /></div>
      </div>
      <div className="ptm-outline__lessons">
        {lessons.map((l, i) => (
          <div key={l.title} className={`ptm-lrow ptm-lrow--${l.state}`} style={{ '--i': i } as CSSProperties}>
            <span className="ptm-lrow__num">
              {l.state === 'done' ? <img loading="lazy" decoding="async" src={checkGreen} alt="" width={7} height={7} /> : i + 1}
            </span>
            <div className="ptm-lrow__text">
              <p className="ptm-lrow__title">{l.title}</p>
              <p className="ptm-lrow__meta">
                <ThemedImg dark={l.video ? circlePlay : typeIcon} light={l.video ? circlePlayLight : typeIconLight} alt="" width={6} height={6} />
                {l.meta}
              </p>
            </div>
          </div>
        ))}
      </div>
      <span className="ptm-outline__back"><ThemedImg dark={arrowLeft} light={arrowLeftLight} alt="" width={8} height={8} />Path overview</span>
    </div>
  )
}

function WaitlistMock() {
  return (
    <div className="ptm-mock ptm-form">
      <div className="ptm-form__head">
        <span className="ptm-form__badge"><ThemedImg dark={sparkles} light={sparklesLight} alt="" width={10} height={10} /></span>
        <div className="ptm-form__text">
          <p className="ptm-form__title">Join the waitlist</p>
          <p className="ptm-form__desc">Be first in when Matr Studio opens. We will email you an invite.</p>
        </div>
        <ThemedImg className="ptm-form__divider" dark={dividerDashed} light={dividerDashedLight} alt="" />
      </div>
      <div className="ptm-form__fields">
        <div className="ptm-field"><span className="ptm-field__label">Full name</span><span className="ptm-field__input">Ada Lovelace</span></div>
        <div className="ptm-field"><span className="ptm-field__label">Email</span><span className="ptm-field__input">ada@example.com</span></div>
        <div className="ptm-field">
          <span className="ptm-field__label">I am mostly a…</span>
          <span className="ptm-field__input">Designer, developer or both<ThemedImg dark={chevronDown} light={chevronDownLight} alt="" width={10} height={10} /></span>
        </div>
        <span className="ptm-check"><i><Icon src={iconCheck} size={8} /></i>Email me when new paths launch</span>
      </div>
      <div className="ptm-form__foot">
        <span className="ptm-btn ptm-btn--outline">Cancel</span>
        <span className="ptm-btn ptm-btn--strong">Join the waitlist</span>
      </div>
    </div>
  )
}

interface EmailProps {
  className: string
  tag: string
  headline: string
  body: string
  button: string
  link: string
}

function Email({ className, tag, headline, body, button, link }: EmailProps) {
  return (
    <div className={`ptm-mock ptm-email ${className}`}>
      <ThemedImg className="ptm-email__wordmark" dark={wordmark} light={wordmarkLight} alt="matrstudio." />
      <div className="ptm-email__card">
        <span className="ptm-email__tag"><i />{tag}</span>
        <p className="ptm-email__headline">{headline}</p>
        <p className="ptm-email__body">{body}</p>
        <span className="ptm-email__btn">{button}</span>
        <p className="ptm-email__link">{link}</p>
        <ThemedImg className="ptm-email__divider" dark={dividerSm} light={dividerSmLight} alt="" />
        <div className="ptm-email__sign"><span>Keep learning,</span><b>The Matr Studio team</b></div>
      </div>
      <p className="ptm-email__legal">
        You are getting this email because you have an account or joined the waitlist at matrstudio.com. © Matr Studio
      </p>
    </div>
  )
}

function Card({ icon, label, caption, children }: { icon: string; label: string; caption: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLElement>(0.3)
  const playing = inView && !prefersReducedMotion()
  return (
    <article ref={ref} className={`ptm-card${playing ? ' is-playing' : ''}`}>
      <div className="ptm-card__label">
        <Icon src={icon} size={26} />
        <h3>{label}</h3>
      </div>
      <div className="ptm-card__art"><div className="ptm-stage">{children}</div></div>
      <p className="ptm-card__caption">{caption}</p>
    </article>
  )
}

export function PatternsTemplatesEmails() {
  return (
    <section className="ptm">
      <div className="ptm__inner">
        <h2 className="ptm__title">Ready-made screens.<br />For every Matr Studio flow.</h2>
        <div className="ptm__cards">
          <Card icon={iconRoute} label="Patterns" caption="Design a whole screen in minutes, from patterns that already work.">
            <PathCard />
            <LessonOutline />
          </Card>
          <Card icon={iconFileText} label="Templates" caption="Sign-up to onboarding, done. Multi-page templates, ready to edit.">
            <WaitlistMock />
          </Card>
          <Card icon={iconSparkles} label="Brand & emails" caption="Every email and share card, on-brand from the first send.">
            <Email
              className="ptm-email--back" tag="Reset password" headline="Reset your password"
              body="We got a request to reset the password for ada@example.com. The link expires in 30 minutes. If this was not you, you can ignore this email."
              button="Choose a new password" link="Button not working? Paste this link into your browser: https://matrstudio.com/reset/41ad…"
            />
            <Email
              className="ptm-email--front" tag="Confirm email" headline="Confirm your email"
              body="Hi Ada, tap the button below to confirm your email and finish setting up your Matr Studio account."
              button="Confirm email" link="Button not working? Paste this link into your browser: https://matrstudio.com/confirm/8f2c…"
            />
          </Card>
        </div>
      </div>
    </section>
  )
}
