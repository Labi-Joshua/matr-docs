import { LpbRating } from './LpbRating'

// Rating: values 0 (empty), 1, 2 and 3 as drawn. Each one is interactive: hover, click, or use the arrow keys.
export function LpbRatingExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '16px 32px' }}>
      <LpbRating defaultValue={0} label="Rating, no stars" />
      <LpbRating defaultValue={1} label="Rating, 1 star" />
      <LpbRating defaultValue={2} label="Rating, 2 stars" />
      <LpbRating defaultValue={3} label="Rating, 3 stars" />
    </div>
  )
}
