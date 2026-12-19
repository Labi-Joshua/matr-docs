import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import box from '../../assets/docs/components/alert/box.svg'
import closeX from '../../assets/docs/components/alert/x.svg'
import crown from '../../assets/docs/components/banner/crown.svg'
import pointer from '../../assets/docs/components/banner/mouse-pointer-click.svg'
import type { AltTone } from './AltAlert'
import { MaskIcon } from './Icon'
import './AltTones.css'
import './BanBanner.css'

export type BanVariant = 'strong' | 'soft' | 'outline'

export interface BanBannerProps {
  /** Strong (default), Soft or Outline. */
  variant?: BanVariant
  /** Status colour: primary (default), neutral, success, error, warning or info. */
  tone?: AltTone
  /** Show the title (Figma "Title", default true). */
  title?: boolean
  /** The title text (Figma "Title" text). */
  titleText?: string
  /** Show the description (Figma "Description", default true). */
  description?: boolean
  /** The description text (Figma "Description Content"). */
  children?: ReactNode
  /** Leading icon: true shows the default icon, a node replaces it, false hides it. */
  icon?: boolean | ReactNode
  /** Slot: the banner's link / action, e.g. a Button / Link. */
  slot?: ReactNode
  /** Show the close button (Figma "Close Button", default true). */
  closeButton?: boolean
  onClose?: () => void
  className?: string
}

/** Banner (Figma "Banner"): a full-width message strip with an icon, title, description, a link and a close button. */
export function BanBanner({
  variant = 'strong',
  tone = 'primary',
  title = true,
  titleText = 'Banner Title Here',
  description = true,
  children = 'Enter your banner message here',
  icon = true,
  slot,
  closeButton = true,
  onClose,
  className = '',
}: BanBannerProps) {
  const lead = icon === true ? <MaskIcon src={box} size={20} /> : icon === false ? null : icon
  return (
    <div role="status" className={`ban ban--${variant} fb-tone fb-tone--${tone} ${className}`}>
      <div className="ban__slot">
        <div className="ban__lead">
          {lead && <span className="ban__icon">{lead}</span>}
          {title && <p className="ban__title">{titleText}</p>}
          {description && <p className="ban__desc">{children}</p>}
        </div>
        {slot}
      </div>
      {closeButton && (
        <button type="button" className="ban__close" onClick={onClose} aria-label="Dismiss banner">
          <MaskIcon src={closeX} size={16} />
        </button>
      )}
    </div>
  )
}

/** Link-style button for a banner's action (Figma "Button / Link"). */
export function BanLink({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
  return href ? (
    <a className="ban__link" href={href} onClick={onClick}>
      {children}
    </a>
  ) : (
    <button type="button" className="ban__link" onClick={onClick}>
      {children}
    </button>
  )
}

/**
 * Figma draws banners at a reduced scale inside the 720px docs column (640px wide: 0.64 of a 1000px banner, or 0.533 of a
 * 1200px one). `BanStage` lays the children out at the real width and scales them down to fit, so every size, gap and
 * font in the CSS is the real one. It never scales up, and shrinks further on narrow screens.
 */
export function BanStage({ base, scale, children }: { base: number; scale: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState({ s: scale, h: 0 })

  useEffect(() => {
    const el = outer.current
    const content = inner.current
    if (!el || !content) return
    const measure = () => {
      const s = Math.min(scale, el.clientWidth / base)
      setFit({ s, h: content.offsetHeight * s })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    ro.observe(content)
    return () => ro.disconnect()
  }, [base, scale])

  const style = { '--ban-scale': fit.s } as CSSProperties
  return (
    <div ref={outer} className="ban-stage" style={{ ...style, height: fit.h || undefined }}>
      <div ref={inner} className="ban-stage__inner" style={{ width: base, transform: `scale(${fit.s})` }}>
        {children}
      </div>
    </div>
  )
}

export type BanPresetName = 'subscribe' | 'floating' | 'trial-subscription' | 'black-friday-sales' | 'new-announcement'

interface PresetSpec {
  floating: boolean
  icon: ReactNode
  title?: string
  message: string
  action: string
  underline?: boolean
}

/** Ready-made banners (Figma "Banner / Presets" Variant). Copy for the last three is a placeholder: Figma lists the names only. */
const PRESETS: Record<BanPresetName, PresetSpec> = {
  subscribe: {
    floating: false,
    icon: <MaskIcon src={crown} size={20} />,
    message: 'Subscribe to our newsletter to get 15% off on your first order',
    action: 'Subscribe',
  },
  floating: {
    floating: true,
    icon: <MaskIcon src={pointer} size={20} />,
    title: 'Floating Banner',
    message: 'I am an example of a Floating Banner',
    action: 'Click Me',
    underline: true,
  },
  'trial-subscription': {
    floating: false,
    icon: <MaskIcon src={crown} size={20} />,
    message: 'Your free trial ends in 3 days. Upgrade to keep every learning path.',
    action: 'Upgrade',
  },
  'black-friday-sales': {
    floating: false,
    icon: <MaskIcon src={crown} size={20} />,
    message: 'Black Friday: 40% off every plan this weekend only',
    action: 'Shop now',
  },
  'new-announcement': {
    floating: true,
    icon: <MaskIcon src={pointer} size={20} />,
    title: 'New',
    message: 'The Form and Charts pages are live',
    action: 'Read more',
    underline: true,
  },
}

/** Banner / Presets (Figma "Banner / Presets"): a flat announcement bar, or a floating rounded card. */
export function BanPresets({ variant = 'subscribe', onAction }: { variant?: BanPresetName; onAction?: () => void }) {
  const p = PRESETS[variant]
  return (
    <div className={`ban-preset fb-tone fb-tone--primary${p.floating ? ' ban-preset--floating' : ''}`} role="status">
      <div className="ban-preset__slot">
        <span className="ban-preset__icon">{p.icon}</span>
        {p.title && <p className="ban-preset__title">{p.title}</p>}
        <p className={p.title ? 'ban-preset__desc' : 'ban-preset__title'}>{p.message}</p>
      </div>
      <button
        type="button"
        className={`ban-preset__link${p.underline ? ' ban-preset__link--native' : ''}`}
        onClick={onAction}
      >
        {p.action}
      </button>
    </div>
  )
}
