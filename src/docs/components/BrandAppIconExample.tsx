import { BrandAppIconTile } from './BrandAppIconTile'

/** The m. app icon at the sizes used across Matr Studio (32 is the default; the first tile shows a 2px edge). */
export function BrandAppIconExample() {
  return (
    <>
      <BrandAppIconTile size={64} border={2} />
      <BrandAppIconTile size={48} />
      <BrandAppIconTile size={64} />
      <BrandAppIconTile size={128} />
    </>
  )
}
