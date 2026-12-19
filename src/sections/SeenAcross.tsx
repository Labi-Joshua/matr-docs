import { ThemedImg } from '../components/ThemedImg'
import type { CSSProperties, ReactNode } from 'react'
import { Button } from '../components/Button'
import celebrationArt from '../assets/seen/celebration-art.svg'
import celebrationArtLight from '../assets/seen/celebration-art-light.svg'
import dividerSolid from '../assets/seen/divider-solid.svg'
import dividerSolidLight from '../assets/seen/divider-solid-light.svg'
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
import swatch from '../assets/seen/swatch.svg'
import gridline from '../assets/seen/gridline.svg'
import gridlineLight from '../assets/seen/gridline-light.svg'
import area from '../assets/seen/area.svg'
import line from '../assets/seen/line.svg'
import point from '../assets/seen/point.svg'
import pointLight from '../assets/seen/point-light.svg'
import wordmark from '../assets/seen/wordmark.svg'
import wordmarkLight from '../assets/seen/wordmark-light.svg'
import dividerDashed from '../assets/seen/divider-dashed.svg'
import dividerDashedLight from '../assets/seen/divider-dashed-light.svg'
import { useInView } from '../hooks/useInView'
import './SeenAcross.css'
import './SeenAcross.motion.css'
import { DOCS } from '../docs/paths'
import { Link } from '../components/Link'

const facts = [
  { icon: iconLessons, iconLight: iconLessonsLight, label: 'Lessons', value: '10 of 10' },
  { icon: iconTime, iconLight: iconTimeLight, label: 'Time', value: 'About 7 hrs' },
  { icon: iconDays, iconLight: iconDaysLight, label: 'Finished in', value: '12 days' },
]

const suggestions = [
  { icon: iconPath1, title: 'UI/UX Design Foundations', meta: '12 lessons · 8 hrs' },
  { icon: iconPath2, title: 'Design Systems 101', meta: '11 lessons · 6 hrs' },
]

const yAxis = [
  { label: '1.2k', top: 5.4 },
  { label: '800', top: 37.7 },
  { label: '400', top: 70 },
  { label: '0', top: 102.3 },
]
const xAxis = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']

/** One surface card. `index` staggers its animation; `is-playing` is on while the card is on screen. */
function Surface({ index, to, label, children }: { index: number; to: string; label: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.35)
  return (
    <div ref={ref} className={`seen__card${inView ? ' is-playing' : ''}`} style={{ '--i': index } as CSSProperties}>
      <Link to={to} className="seen__link" aria-label={label}>
        <div className="seen__preview">
          {children}
          <div className="seen__fade" />
        </div>
      </Link>
    </div>
  )
}

export function SeenAcross() {
  return (
    <section className="seen">
      <div className="seen__inner container">
        <div className="seen__header">
          <div className="seen__heading">
            <h2 className="seen__title">Every Matr Studio surface is built with it</h2>
            <p className="seen__sub">
              The learner app, the admin portal, our emails and matrstudio.com all come from the same file.
            </p>
          </div>
          <Button variant="secondary" size="sm" className="btn--44" href={DOCS.patterns}>See the patterns</Button>
        </div>

        <div className="seen__grid">
          <Surface index={0} to={DOCS.appShell} label="Learner app in the docs">
            <div className="smodal">
              <ThemedImg className="smodal__art" dark={celebrationArt} light={celebrationArtLight} alt="" />
              <div className="smodal__content">
                <div className="smodal__hero">
                  <span className="sbadge"><i />Path completed</span>
                  <p className="smodal__title">You finished Product Design Essentials</p>
                  <p className="smodal__text">Ten lessons done. That’s a real step forward, Ada.</p>
                </div>
                <ThemedImg className="smodal__divider" dark={dividerSolid} light={dividerSolidLight} alt="" />
                <div className="smodal__facts">
                  {facts.map((f) => (
                    <div key={f.label} className="sfact">
                      <span className="sfact__tile"><ThemedImg dark={f.icon} light={f.iconLight} alt="" width={8} height={8} /></span>
                      <div>
                        <p className="sfact__label">{f.label}</p>
                        <p className="sfact__value">{f.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="smodal__rate">
                  <p className="smodal__rate-title">How was this path?</p>
                  <div className="smodal__stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <ThemedImg key={i} dark={star} light={starLight} alt="" width={13} height={13} />
                    ))}
                  </div>
                  <p className="smodal__rate-note">Your rating helps our curators keep paths useful.</p>
                </div>
                <ThemedImg className="smodal__divider" dark={dividerSolid} light={dividerSolidLight} alt="" />
                <div className="smodal__keep">
                  <p className="smodal__keep-title">Keep going</p>
                  {suggestions.map((s) => (
                    <div key={s.title} className="smini">
                      <span className="smini__tile"><img loading="lazy" decoding="async" src={s.icon} alt="" width={8} height={8} /></span>
                      <div>
                        <p className="smini__title">{s.title}</p>
                        <p className="smini__meta">{s.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="smodal__actions">
                  <span className="sbtn sbtn--secondary">Back to path</span>
                  <span className="sbtn sbtn--strong">
                    <ThemedImg dark={share} light={shareLight} alt="" width={9} height={9} />
                    Share achievement
                  </span>
                </div>
              </div>
              <span className="smodal__close"><ThemedImg dark={closeIcon} light={closeIconLight} alt="" width={9} height={9} /></span>
            </div>
          </Surface>

          <Surface index={1} to={DOCS.patterns} label="Admin portal patterns in the docs">
            <div className="schart">
              <div className="schart__header">
                <div>
                  <p className="schart__title">Weekly activity</p>
                  <p className="schart__sub">Lessons completed and resources saved</p>
                </div>
                <span className="schart__legend">
                  <img loading="lazy" decoding="async" src={swatch} alt="" width={4} height={4} />
                  Active learners
                </span>
              </div>
              <div className="schart__plot">
                {yAxis.map((y) => (
                  <span key={y.label} style={{ '--n': yAxis.indexOf(y) } as CSSProperties}>
                    <ThemedImg className="schart__grid" dark={gridline} light={gridlineLight} alt="" style={{ top: y.top }} />
                    <span className="schart__tick" style={{ top: y.top - 4.3 }}>{y.label}</span>
                  </span>
                ))}
                {xAxis.map((x, i) => (
                  <span key={`${x}-${i}`} className="schart__tick schart__tick--x" style={{ left: 15 + i * 34.3, '--n': i + 2 } as CSSProperties}>{x}</span>
                ))}
                <img loading="lazy" decoding="async" className="schart__area" src={area} alt="" />
                <img loading="lazy" decoding="async" className="schart__line" src={line} alt="" />
                <ThemedImg className="schart__point" dark={point} light={pointLight} alt="" />
              </div>
            </div>
          </Surface>

          <Surface index={2} to={DOCS.brand} label="Brand emails in the docs">
            <div className="semail">
              <ThemedImg className="semail__wordmark" dark={wordmark} light={wordmarkLight} alt="matrstudio." />
              <div className="semail__card">
                <span className="stag"><i />Waitlist invite</span>
                <p className="semail__headline">You are in</p>
                <p className="semail__body">
                  Your spot on the Matr Studio waitlist has come up. Create your account to start your first learning
                  path.
                </p>
                <span className="sbtn sbtn--strong semail__btn">Create my account</span>
                <p className="semail__fine">
                  Button not working? Paste this link into your browser: https://matrstudio.com/invite/7b19…
                </p>
                <ThemedImg className="semail__divider" dark={dividerDashed} light={dividerDashedLight} alt="" />
                <div className="semail__sign">
                  <p>Keep learning,</p>
                  <p>The Matr Studio team</p>
                </div>
              </div>
              <p className="semail__fine">
                You are getting this email because you have an account or joined the waitlist at matrstudio.com. ©
                Matr Studio
              </p>
            </div>
          </Surface>
        </div>
      </div>
    </section>
  )
}
