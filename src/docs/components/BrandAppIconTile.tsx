import monogram from '../../assets/docs/foundations/brand/monogram.svg'
import './BrandAppIconTile.css'

interface BrandAppIconTileProps {
  /** Tile size in px: 32, 48, 64 or 128 in the design system. */
  size: number
  /** Border width in px (the first tile in the Figma preview has a 2px edge). */
  border?: number
}

/**
 * The "m." monogram on a white tile with a hairline edge. Locked to light colours (not theme tokens) so it looks the
 * same on any background, as in Figma "Brand / App Icon". Corner radius is size / 4.
 */
export function BrandAppIconTile({ size, border = 1 }: BrandAppIconTileProps) {
  return (
    <span className="bicon" style={{ width: size, height: size, borderRadius: size / 4, borderWidth: border }} role="img" aria-label="Matr Studio app icon">
      <img className="bicon__mark" src={monogram} alt="" draggable={false} />
    </span>
  )
}
