import { useState } from 'react'
import { LpbArticlePreview } from './LpbArticlePreview'

// Article Preview: Default, then Reading (the article is open in a separate window). Press "Open reading window" to switch.
export function LpbArticlePreviewExample() {
  const [reading, setReading] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', alignItems: 'center' }}>
      <LpbArticlePreview state={reading ? 'reading' : 'default'} onOpenWindow={() => setReading(true)} onOpenTab={() => setReading(false)} />
      <LpbArticlePreview state="reading" />
    </div>
  )
}
