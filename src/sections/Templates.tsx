import { ThemedImg } from '../components/ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import { FeatureRow } from './FeatureRow'
import bg from '../assets/templates/bg.webp'
import logo from '../assets/templates/logo.svg'
import logoLight from '../assets/templates/logo-light.svg'
import eye from '../assets/templates/eye.svg'
import eyeLight from '../assets/templates/eye-light.svg'
import divider from '../assets/templates/divider.svg'
import dividerLight from '../assets/templates/divider-light.svg'
import googleMask from '../assets/templates/google-mask.svg'
import google from '../assets/templates/google.svg'
import github from '../assets/templates/github.svg'
import githubLight from '../assets/templates/github-light.svg'
import './Templates.css'
import { DOCS } from '../docs/paths'

function SignInMock() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <div ref={ref} className={`signin${playing ? ' is-playing' : ''}`}>
      <div className="signin__form">
        <div className="signin__head">
          <ThemedImg className="signin__logo" dark={logo} light={logoLight} alt="" />
          <div className="signin__titles">
            <p className="signin__title">Sign In</p>
            <p className="signin__hint">Don’t have an account? <b>Sign up</b></p>
          </div>
        </div>
        <div className="signin__fields">
          <div className="signin__field">
            <span className="signin__label">Email</span>
            <span className="signin__input" />
          </div>
          <div className="signin__field">
            <span className="signin__label">Password <b className="signin__forgot">Forgot Password?</b></span>
            <span className="signin__input"><span className="signin__dots">••••••••••••</span><ThemedImg dark={eye} light={eyeLight} alt="" width={9} height={9} /></span>
          </div>
          <span className="signin__btn">Sign In</span>
        </div>
        <div className="signin__or">
          <ThemedImg dark={divider} light={dividerLight} alt="" /><span>Or continue with</span><ThemedImg dark={divider} light={dividerLight} alt="" />
        </div>
        <div className="signin__social">
          <span className="signin__soc">
            <i
              className="signin__google"
              style={{ backgroundImage: `url(${google})`, maskImage: `url(${googleMask})`, WebkitMaskImage: `url(${googleMask})` }}
            />
            Google
          </span>
          <span className="signin__soc"><ThemedImg dark={github} light={githubLight} alt="" width={9} height={9} />Github</span>
        </div>
      </div>
      <div className="signin__art"><img loading="lazy" decoding="async" src={bg} alt="" /></div>
    </div>
  )
}

export function Templates() {
  return (
    <FeatureRow
      className="templates"
      reverse
      title="Build flows faster with ready-made multi-page templates."
      body="Sign in, sign up, verification, password reset and onboarding come as full screens, built from the same components, so you can stop wireframing and start building."
      bullets={[
        { value: '8', label: 'page templates with several layouts each' },
        { value: '3', label: 'sizes per screen: desktop, tablet and mobile' },
        { value: 'Light & dark', label: 'from the same frames' },
      ]}
      cta="Browse templates"
      ctaHref={DOCS.templates}
      visual={<SignInMock />}
    />
  )
}
