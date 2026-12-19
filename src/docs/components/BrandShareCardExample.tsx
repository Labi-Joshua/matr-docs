import { BrandShareCardPreview } from './BrandShareCardPreview'
import { newPathCard, pathCompletedCard } from './brandPreviewData'

/** The two Open Graph share cards: a completed path and a new path announcement. */
export function BrandShareCardExample() {
  return (
    <>
      <BrandShareCardPreview card={pathCompletedCard} />
      <BrandShareCardPreview card={newPathCard} />
    </>
  )
}
