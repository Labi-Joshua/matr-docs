import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import mockupBg from '../../assets/docs/foundations/assets/mockup-bg.webp'
import mockupMastercard from '../../assets/docs/foundations/assets/mockup-mastercard.svg'
import mockupNfc from '../../assets/docs/foundations/assets/mockup-nfc.svg'
import mockupChip from '../../assets/docs/foundations/assets/mockup-chip.svg'
import fileBase from '../../assets/docs/foundations/assets/file-base.svg'
import fileFlap from '../../assets/docs/foundations/assets/file-flap.svg'
import type { AstPreviewItem } from '../pages/foundations/assets.data'
import './AstPreview.css'

const inset = (value?: string): CSSProperties | undefined => (value ? { inset: value } : undefined)

/** One asset in a preview row (Figma "Preview" cells: 48×48, logos in 180×48). Decorative art with an accessible name. */
export function AstPreviewCell({ item }: { item: AstPreviewItem }) {
  switch (item.kind) {
    case 'logo':
      return (
        <div className="ast-cell ast-cell--logo" role="img" aria-label={`${item.label} logo`}>
          <img
            className="ast-cell__logo"
            src={item.src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ width: item.w, height: item.h, marginTop: item.dy ? item.dy * 2 : undefined }}
          />
        </div>
      )
    case 'icon':
      return (
        <div className="ast-cell" role="img" aria-label={item.label}>
          <span className="ast-inset" style={inset(item.inset) ?? { inset: 0 }}>
            <img className="ast-img" src={item.src} alt="" loading="lazy" decoding="async" />
          </span>
        </div>
      )
    case 'file':
      return (
        <div className="ast-cell" role="img" aria-label={item.label}>
          <img className="ast-file__base" src={fileBase} alt="" loading="lazy" decoding="async" />
          <img className="ast-file__flap" src={fileFlap} alt="" loading="lazy" decoding="async" />
          <span className="ast-file__badge" style={{ background: item.color }}>
            {item.text}
          </span>
        </div>
      )
    case 'cursor':
      return (
        <div className="ast-cell ast-cell--clip" role="img" aria-label={item.label}>
          {item.inset ? (
            <span className="ast-inset" style={{ inset: item.inset }}>
              <span className="ast-inset" style={{ inset: item.bleed }}>
                <img className="ast-img" src={item.src} alt="" loading="lazy" decoding="async" />
              </span>
            </span>
          ) : (
            <span className="ast-inset" style={{ inset: 0 }}>
              <img className="ast-img" src={item.src} alt="" loading="lazy" decoding="async" />
            </span>
          )}
        </div>
      )
    case 'card-full':
      return (
        <div className="ast-cell" role="img" aria-label={`${item.label} card`}>
          <span className="ast-inset" style={{ inset: item.inset }}>
            <span className="ast-inset" style={{ inset: item.bleed }}>
              <img className="ast-img" src={item.src} alt="" loading="lazy" decoding="async" />
            </span>
          </span>
        </div>
      )
    case 'card':
      return (
        <div className="ast-cell" role="img" aria-label={`${item.label} card`}>
          <span className="ast-card">
            <span className="ast-inset" style={{ inset: item.inset }}>
              <img className="ast-img" src={item.src} alt="" loading="lazy" decoding="async" />
            </span>
          </span>
        </div>
      )
  }
}

const CARD_W = 410.8

/**
 * The Figma "Credit Card / Mockup" at its design size (410.8×247), scaled down with the container on narrow screens.
 * Text stays white because the card is a photo: it should read the same in light and dark docs.
 */
export function AstCardMockup() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const update = () => setScale(Math.min(1, el.clientWidth / CARD_W))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={hostRef} className="ast-mock" style={{ height: 247 * scale }}>
      <div className="ast-mock__card" style={{ transform: `scale(${scale})` }} role="img" aria-label="Matr Studio credit card mockup, card number 2534 2874 0375 1885, Anna Mave">
        <img className="ast-mock__photo" src={mockupBg} alt="" loading="lazy" decoding="async" />
        <span className="ast-mock__tint" />
        <span className="ast-mock__brand">
          <span className="ast-mock__brand-box">
            <span className="ast-inset" style={{ inset: '24.63% 22.95% 23.13% 22.6%' }}>
              <img className="ast-img" src={mockupMastercard} alt="" loading="lazy" decoding="async" />
            </span>
          </span>
        </span>
        <span className="ast-mock__holder">
          <span className="ast-mock__row">
            <span className="ast-mock__name">Anna Mave</span>
            <span className="ast-mock__expiry">09/36</span>
          </span>
          <span className="ast-mock__number">2534 2874 0375 1885</span>
        </span>
        <span className="ast-mock__company">Matr Studio.</span>
        <img className="ast-mock__nfc" src={mockupNfc} alt="" loading="lazy" decoding="async" />
        <span className="ast-mock__chip">
          <img className="ast-img" src={mockupChip} alt="" loading="lazy" decoding="async" />
        </span>
      </div>
    </div>
  )
}
