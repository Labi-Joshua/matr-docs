import art from '../../assets/docs/foundations/brand/share-art.webp'
import wordmark from '../../assets/matrstudio-wordmark.svg'
import wordmarkLight from '../../assets/matrstudio-wordmark-light.svg'
import { ThemedImg } from '../../components/ThemedImg'
import type { BrandShareCardContent } from './brandPreviewData'
import './BrandShareCardPreview.css'

/** 1200 × 630 Open Graph card (Figma "Brand / Share Card", shown at 640 × 336), scaled with its container. */
export function BrandShareCardPreview({ card }: { card: BrandShareCardContent }) {
  return (
    <div className="bsc" role="img" aria-label={`${card.headline}: share card preview`}>
      <div className="bsc__card" aria-hidden="true">
        <div className="bsc__content">
          <ThemedImg className="bsc__wordmark" dark={wordmark} light={wordmarkLight} alt="" />
          <span className="bsc__spacer" />
          <span className={`bsc__tag bsc__tag--${card.tone}`}>
            <span className="bsc__dot" />
            <span className="bsc__tag-label">{card.tag}</span>
          </span>
          <p className="bsc__headline">{card.headline}</p>
          <p className="bsc__meta">{card.meta}</p>
          <span className="bsc__spacer" />
          <p className="bsc__url">matrstudio.com</p>
        </div>
        <div className="bsc__art">
          <img className="bsc__art-img" src={art} alt="" loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  )
}
