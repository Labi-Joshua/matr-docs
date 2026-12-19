import avatarTenzn from '../../assets/docs/components/hover-card/avatar-tenzn.png'
import avatarWave from '../../assets/docs/components/hover-card/avatar-wave.png'
import calendar from '../../assets/docs/components/hover-card/calendar.svg'
import earthLock from '../../assets/docs/components/hover-card/earth-lock.svg'
import heart from '../../assets/docs/components/hover-card/heart.svg'
import mail from '../../assets/docs/components/hover-card/mail.svg'
import mapPinned from '../../assets/docs/components/hover-card/map-pinned.svg'
import share from '../../assets/docs/components/hover-card/share.svg'
import users from '../../assets/docs/components/hover-card/users.svg'
import verified from '../../assets/docs/components/hover-card/verified.svg'
import { HcdHoverCard } from './HcdHoverCard'
import { MaskIcon } from './Icon'

/** Figma variant "User Preview": a trigger (small avatar + name) and a profile card with actions. */
export function HcdUserPreview({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <HcdHoverCard
      label="Tenzn Jonar profile preview"
      defaultOpen={defaultOpen}
      trigger={
        <>
          <span className="hcd-avatar" style={{ width: 24, height: 24 }}>
            <img src={avatarTenzn} alt="" />
          </span>
          <span className="hcd-trigger-name">Tenzn Jonar</span>
        </>
      }
    >
      <div className="hcd-row">
        <span className="hcd-avatar" style={{ width: 48, height: 48 }}>
          <img src={avatarTenzn} alt="" />
          <img className="hcd-avatar__badge" src={verified} alt="Verified" />
        </span>
        <div className="hcd-actions">
          <button type="button" className="hcd-iconbtn" aria-label="Schedule a call">
            <MaskIcon src={calendar} size={16} />
          </button>
          <button type="button" className="hcd-iconbtn" aria-label="Send a message">
            <MaskIcon src={mail} size={16} />
          </button>
          <button type="button" className="hcd-primary">Follow</button>
        </div>
      </div>
      <div className="hcd-stack">
        <div className="hcd-names">
          <div className="hcd-name">
            <p className="hcd-name__text">Tenzn Jonar</p>
            <span className="hcd-tag">@tenzn_ui</span>
          </div>
          <p className="hcd-sub">Works at @Matr Studio</p>
        </div>
        <p className="hcd-bio">UI/UX Designer - Crafting intuitive website experiences for tech innovators.</p>
      </div>
    </HcdHoverCard>
  )
}

/** Figma "Organization Preview": a group card with a description, details and Request / like / share actions. */
export function HcdOrganizationPreview({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <HcdHoverCard
      label="Azure Coast Society preview"
      defaultOpen={defaultOpen}
      trigger={
        <>
          <span className="hcd-avatar" style={{ width: 40, height: 40 }}>
            <img src={avatarWave} alt="" />
          </span>
          <span className="hcd-trigger-copy">
            <span className="hcd-trigger-name">Zoya Petrova</span>
            <span className="hcd-trigger-sub">Engineering partner for @Matr Studio</span>
          </span>
        </>
      }
    >
      <div className="hcd-stack">
        <div className="hcd-row">
          <div className="hcd-copy">
            <p className="hcd-title">Azure Coast Society</p>
            <p className="hcd-desc">Hey water enthusiasts! Anyone in Queens who loves exploring scenic rivers and lakes? Let’s plan some trips!</p>
          </div>
          <span className="hcd-avatar" style={{ width: 40, height: 40 }}>
            <img src={avatarWave} alt="" />
          </span>
        </div>
        <div className="hcd-badges">
          <span className="hcd-badge"><MaskIcon src={mapPinned} size={16} />Berlin, Germany</span>
          <span className="hcd-badge"><MaskIcon src={earthLock} size={16} />Public</span>
          <span className="hcd-badge"><MaskIcon src={users} size={16} />489</span>
        </div>
      </div>
      <hr className="hcd-rule" />
      <div className="hcd-footer">
        <div className="hcd-footer__icons">
          <button type="button" className="hcd-iconbtn hcd-iconbtn--lg" aria-label="Like">
            <MaskIcon src={heart} size={20} />
          </button>
          <button type="button" className="hcd-iconbtn hcd-iconbtn--lg" aria-label="Share">
            <MaskIcon src={share} size={20} />
          </button>
        </div>
        <button type="button" className="hcd-primary hcd-primary--lg">Request</button>
      </div>
    </HcdHoverCard>
  )
}
