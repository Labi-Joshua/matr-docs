import type { ReactNode } from 'react'
import { ThemedImg } from '../components/ThemedImg'
import { useInView } from '../hooks/useInView'
import { MetricCard, PathCard } from './MoreOfSystem'
import swatch1 from '../assets/chart/swatch-1.svg'
import swatch2 from '../assets/chart/swatch-2.svg'
import gridline from '../assets/chart/gridline.svg'
import gridlineLight from '../assets/chart/gridline-light.svg'
import line1 from '../assets/chart/line-1.svg'
import line2 from '../assets/chart/line-2.svg'
import point1 from '../assets/chart/point-1.svg'
import point1Light from '../assets/chart/point-1-light.svg'
import point2 from '../assets/chart/point-2.svg'
import point2Light from '../assets/chart/point-2-light.svg'
import sparkles from '../assets/icons/sparkles.svg'
import sparklesLight from '../assets/icons/sparkles-light.svg'
import dividerDashed from '../assets/icons/divider-dashed.svg'
import dividerDashedLight from '../assets/icons/divider-dashed-light.svg'
import chevronDown from '../assets/icons/chevron-down.svg'
import chevronDownLight from '../assets/icons/chevron-down-light.svg'
import check from '../assets/icons/check.svg'
import circlePlay from '../assets/patterns/circle-play.svg'
import circlePlayLight from '../assets/patterns/circle-play-light.svg'
import typeIcon from '../assets/patterns/type-icon.svg'
import typeIconLight from '../assets/patterns/type-icon-light.svg'
import lessonCheck from '../assets/patterns/check.svg'
import arrowLeft from '../assets/patterns/arrow-left.svg'
import arrowLeftLight from '../assets/patterns/arrow-left-light.svg'
import celebrationArt from '../assets/seen/celebration-art.svg'
import celebrationArtLight from '../assets/seen/celebration-art-light.svg'
import iconLessons from '../assets/seen/icon-lessons.svg'
import iconLessonsLight from '../assets/seen/icon-lessons-light.svg'
import iconTime from '../assets/seen/icon-time.svg'
import iconTimeLight from '../assets/seen/icon-time-light.svg'
import iconDays from '../assets/seen/icon-days.svg'
import iconDaysLight from '../assets/seen/icon-days-light.svg'
import star from '../assets/seen/star.svg'
import starLight from '../assets/seen/star-light.svg'
import iconPath1 from '../assets/seen/icon-path-1.svg'
import iconPath2 from '../assets/seen/icon-path-2.svg'
import share from '../assets/seen/share.svg'
import shareLight from '../assets/seen/share-light.svg'
import closeIcon from '../assets/seen/x.svg'
import closeIconLight from '../assets/seen/x-light.svg'
import wordmark from '../assets/seen/wordmark.svg'
import wordmarkLight from '../assets/seen/wordmark-light.svg'
import emailDivider from '../assets/seen/divider-dashed.svg'
import emailDividerLight from '../assets/seen/divider-dashed-light.svg'
import './ComponentCarousel.css'

/** 28px glyphs for the app-icon tiles (Lucide shapes, drawn with currentColor so they follow the theme). */
const GLYPHS: Record<string, ReactNode> = {
  'trending-up': <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>,
  route: <><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></>,
  sparkles: <><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4" /><path d="M22 5h-4" /><path d="M4 17v2" /><path d="M5 18H3" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  'file-text': <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></>,
  'book-open': <><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
}

type Tone = 'primary' | 'strong' | 'elevated'

function Card({ wide, glyph, tone, children }: { wide?: boolean; glyph: keyof typeof GLYPHS; tone: Tone; children: ReactNode }) {
  return (
    <div className={`lcar__card${wide ? ' lcar__card--wide' : ''}`}>
      <div className="lcar__ui">{children}</div>
      <span className={`lcar__app lcar__app--${tone}`}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {GLYPHS[glyph]}
        </svg>
      </span>
    </div>
  )
}

const Y_TICKS = [
  { v: '0', left: 18.46, top: 168, line: 175.38 },
  { v: '10', left: 14.77, top: 126.46, line: 133.85 },
  { v: '20', left: 12, top: 84.92, line: 92.31 },
  { v: '30', left: 12.92, top: 43.38, line: 50.77 },
  { v: '40', left: 12, top: 1.85, line: 9.23 },
]
const X_TICKS = [25.85, 83.47, 142.02, 200.57, 258.66, 317.21, 376.22, 434.31]

function ChartLine() {
  return (
    <div className="lcl">
      <div className="lcl__header">
        <div className="lcl__text">
          <p className="lcl__title">Weekly activity</p>
          <p className="lcl__sub">Lessons completed and resources saved</p>
        </div>
        <div className="lcl__legend">
          <span><img src={swatch1} alt="" width={7.385} height={7.385} />Lessons</span>
          <span><img src={swatch2} alt="" width={7.385} height={7.385} />Saves</span>
        </div>
      </div>
      <div className="lcl__plot">
        {Y_TICKS.map((y) => (
          <span key={y.v}>
            <ThemedImg className="lcl__grid" dark={gridline} light={gridlineLight} style={{ top: y.line }} />
            <span className="lcl__tick" style={{ left: y.left, top: y.top }}>{y.v}</span>
          </span>
        ))}
        {X_TICKS.map((left, i) => (
          <span key={i} className="lcl__tick" style={{ left, top: 182.77 }}>W{i + 1}</span>
        ))}
        <img className="lcl__line" src={line1} alt="" style={{ left: 32.3, top: 29.08, width: 411.7, height: 97.4 }} />
        <ThemedImg className="lcl__point" dark={point1} light={point1Light} style={{ left: 438.46, top: 25.38 }} />
        <img className="lcl__line" src={line2} alt="" style={{ left: 32.3, top: 91.38, width: 411.7, height: 60 }} />
        <ThemedImg className="lcl__point" dark={point2} light={point2Light} style={{ left: 438.46, top: 87.69 }} />
      </div>
    </div>
  )
}

function Field({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div className="lwl__field">
      <span className="lwl__label">{label}</span>
      <span className="lwl__input">
        <span>{value}</span>
        {select && <ThemedImg dark={chevronDown} light={chevronDownLight} alt="" />}
      </span>
    </div>
  )
}

function Waitlist() {
  return (
    <div className="lwl">
      <div className="lwl__header">
        <span className="lwl__badge"><ThemedImg dark={sparkles} light={sparklesLight} alt="" /></span>
        <div className="lwl__text">
          <p className="lwl__title">Join the waitlist</p>
          <p className="lwl__desc">Be first in when Matr Studio opens. We will email you an invite.</p>
        </div>
        <ThemedImg className="lwl__divider" dark={dividerDashed} light={dividerDashedLight} alt="" />
      </div>
      <div className="lwl__fields">
        <Field label="Full name" value="Ada Lovelace" />
        <Field label="Email" value="ada@example.com" />
        <Field label="I am mostly a…" value="Designer, developer or both" select />
        <span className="lwl__check">
          <span className="lwl__box"><img src={check} alt="" /></span>
          Email me when new paths launch
        </span>
      </div>
      <div className="lwl__footer">
        <span className="lwl__btn">Cancel</span>
        <span className="lwl__btn lwl__btn--strong">Join the waitlist</span>
      </div>
    </div>
  )
}

const LESSONS: { title: string; meta: string; video: boolean }[] = [
  { title: 'What product designers actually do', meta: 'Video · 12 min', video: true },
  { title: 'Framing the problem', meta: 'Article · 10 min read', video: false },
  { title: 'Talking to users', meta: 'Video · 18 min', video: true },
  { title: 'Turning research into insights', meta: 'Article · 8 min read', video: false },
  { title: 'Mapping user flows', meta: 'Video · 15 min', video: true },
  { title: 'Sketching ideas fast', meta: 'Video · 11 min', video: true },
  { title: 'Wireframes that answer questions', meta: 'Article · 9 min read', video: false },
  { title: 'From wireframe to prototype', meta: 'Video · 22 min', video: true },
  { title: 'Testing with five users', meta: 'Article · 7 min read', video: false },
  { title: 'Shipping and measuring', meta: 'Video · 16 min', video: true },
]

function Outline() {
  return (
    <div className="lol">
      <div className="lol__header">
        <p className="lol__title">Product Design Essentials</p>
        <p className="lol__sub">3 of 10 lessons done · 30%</p>
        <div className="lol__bar"><i /></div>
      </div>
      <div className="lol__lessons">
        {LESSONS.map((l, i) => {
          const state = i < 3 ? 'done' : i === 3 ? 'current' : 'todo'
          return (
            <div key={l.title} className={`lol__row lol__row--${state}`}>
              <span className="lol__num">
                {state === 'done' ? <img src={lessonCheck} alt="" /> : i + 1}
              </span>
              <span className="lol__copy">
                <span className="lol__name">{l.title}</span>
                <span className="lol__meta">
                  {l.video
                    ? <ThemedImg dark={circlePlay} light={circlePlayLight} alt="" />
                    : <ThemedImg dark={typeIcon} light={typeIconLight} alt="" />}
                  {l.meta}
                </span>
              </span>
            </div>
          )
        })}
      </div>
      <span className="lol__back">
        <ThemedImg dark={arrowLeft} light={arrowLeftLight} alt="" />
        Path overview
      </span>
    </div>
  )
}

function Email() {
  return (
    <div className="lem">
      <ThemedImg className="lem__wordmark" dark={wordmark} light={wordmarkLight} alt="" />
      <div className="lem__card">
        <span className="lem__tag"><i />Path completed</span>
        <p className="lem__headline">You finished UI/UX Design Foundations</p>
        <p className="lem__body">Twelve lessons done. Share your achievement or pick your next path from the Library.</p>
        <span className="lem__btn">View my achievement</span>
        <p className="lem__fine">Button not working? Paste this link into your browser: https://matrstudio.com/ada/ui-ux-design-foundations</p>
        <ThemedImg className="lem__divider" dark={emailDivider} light={emailDividerLight} alt="" />
        <div className="lem__sign">
          <p>Keep learning,</p>
          <p>The Matr Studio team</p>
        </div>
      </div>
      <p className="lem__fine">You are getting this email because you have an account or joined the waitlist at matrstudio.com. © Matr Studio</p>
    </div>
  )
}

function Fact({ icon, iconLight, label, value }: { icon: string; iconLight: string; label: string; value: string }) {
  return (
    <div className="lcm__fact">
      <span className="lcm__tile"><ThemedImg dark={icon} light={iconLight} alt="" /></span>
      <div>
        <p className="lcm__fact-label">{label}</p>
        <p className="lcm__fact-value">{value}</p>
      </div>
    </div>
  )
}

function CompletionModal() {
  return (
    <div className="lcm">
      <ThemedImg className="lcm__art" dark={celebrationArt} light={celebrationArtLight} alt="" />
      <div className="lcm__content">
        <div className="lcm__hero">
          <span className="lcm__badge"><i />Path completed</span>
          <p className="lcm__title">You finished Product Design Essentials</p>
          <p className="lcm__text">Ten lessons done. That’s a real step forward, Ada.</p>
        </div>
        <hr className="lcm__rule" />
        <div className="lcm__facts">
          <Fact icon={iconLessons} iconLight={iconLessonsLight} label="Lessons" value="10 of 10" />
          <Fact icon={iconTime} iconLight={iconTimeLight} label="Time" value="About 7 hrs" />
          <Fact icon={iconDays} iconLight={iconDaysLight} label="Finished in" value="12 days" />
        </div>
        <div className="lcm__rate">
          <p className="lcm__rate-title">How was this path?</p>
          <div className="lcm__stars">
            {[0, 1, 2, 3, 4].map((i) => <ThemedImg key={i} dark={star} light={starLight} alt="" />)}
          </div>
          <p className="lcm__rate-note">Your rating helps our curators keep paths useful.</p>
        </div>
        <hr className="lcm__rule" />
        <div className="lcm__keep">
          <p className="lcm__keep-title">Keep going</p>
          <div className="lcm__mini">
            <span className="lcm__mini-tile"><img src={iconPath1} alt="" /></span>
            <div><p className="lcm__mini-name">UI/UX Design Foundations</p><p className="lcm__mini-meta">12 lessons · 8 hrs</p></div>
          </div>
          <div className="lcm__mini">
            <span className="lcm__mini-tile"><img src={iconPath2} alt="" /></span>
            <div><p className="lcm__mini-name">Design Systems 101</p><p className="lcm__mini-meta">11 lessons · 6 hrs</p></div>
          </div>
        </div>
        <div className="lcm__actions">
          <span className="lcm__btn">Back to path</span>
          <span className="lcm__btn lcm__btn--strong"><ThemedImg dark={share} light={shareLight} alt="" />Share achievement</span>
        </div>
      </div>
      <span className="lcm__close"><ThemedImg dark={closeIcon} light={closeIconLight} alt="" /></span>
    </div>
  )
}

/** The seven cards of one loop (Figma "Component carousel / Marquee": 600/320 wide cards, 20px apart). */
function Cards() {
  return (
    <>
      <Card wide glyph="trending-up" tone="primary"><ChartLine /></Card>
      <Card glyph="route" tone="strong"><div className="lcar__zoom lcar__zoom--path"><PathCard /></div></Card>
      <Card wide glyph="sparkles" tone="elevated"><Waitlist /></Card>
      <Card glyph="check" tone="primary"><Outline /></Card>
      <Card wide glyph="file-text" tone="strong"><Email /></Card>
      <Card glyph="book-open" tone="elevated"><CompletionModal /></Card>
      <Card wide glyph="clock" tone="primary">
        <div className="lcar__pair">
          <div className="lcar__zoom lcar__zoom--metric"><MetricCard /></div>
          <div className="lcar__zoom lcar__zoom--metric"><MetricCard /></div>
        </div>
      </Card>
    </>
  )
}

/**
 * Component carousel — Figma 193:18410 / 166:11570. A 58s linear loop sliding the track by exactly one set of cards
 * (3500px), so the second copy takes the first one's place. Hover pauses it; reduced motion turns it into a plain swipe row.
 */
export function ComponentCarousel() {
  // Only run the loop while the carousel is on screen.
  const [ref, inView] = useInView<HTMLElement>(0.05)
  return (
    <section ref={ref} className={`lcar${inView ? ' is-running' : ''}`} aria-label="Matr Studio components in real screens">
      <div className="lcar__viewport" aria-hidden="true">
        <div className="lcar__track">
          <div className="lcar__set"><Cards /></div>
          {/* Second copy for the seamless loop: hidden from assistive tech and the tab order. */}
          <div className="lcar__set" aria-hidden="true" inert><Cards /></div>
        </div>
      </div>
    </section>
  )
}
