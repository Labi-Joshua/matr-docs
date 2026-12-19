import { LpbButton } from './LpbButton'
import { LpbIcon } from './LpbIcon'
import './LpbArticlePreview.css'

export interface LpbArticlePreviewProps {
  source?: string
  meta?: string
  title?: string
  excerpt?: string
  /** Default: not opened yet. Reading: the article is open in a separate window. */
  state?: 'default' | 'reading'
  /** Opens the article in the reading window. */
  onOpenWindow?: () => void
  /** Opens the article in a new browser tab. */
  onOpenTab?: () => void
}

/** Article lesson (Figma "Article Preview"): source, title and excerpt, with Open reading window / Open in new tab. */
export function LpbArticlePreview({
  source = 'Nielsen Norman Group',
  meta = 'Article · 8 min read',
  title = 'Turning research into insights',
  excerpt = 'How to move from interview notes to clear, shareable insights your team can act on.',
  state = 'default',
  onOpenWindow,
  onOpenTab,
}: LpbArticlePreviewProps) {
  const reading = state === 'reading'
  return (
    <article className="lpb-article">
      {reading && (
        <p className="lpb-article__banner" role="status">
          <LpbIcon name="window" size={14} />
          Reading in a separate window. Come back here to mark it done.
        </p>
      )}
      <header className="lpb-article__head">
        <span className="lpb-article__tile">
          <LpbIcon name="fileText" size={16} />
        </span>
        <div className="lpb-article__who">
          <p className="lpb-article__source">{source}</p>
          <p className="lpb-article__meta">{meta}</p>
        </div>
      </header>
      <h3 className="lpb-article__title">{title}</h3>
      <p className="lpb-article__excerpt">{excerpt}</p>
      <div className="lpb-article__actions">
        <LpbButton variant="soft" icon="window" onClick={onOpenWindow}>
          {reading ? 'Bring window to front' : 'Open reading window'}
        </LpbButton>
        <LpbButton variant="ghost" icon="external" onClick={onOpenTab}>
          Open in new tab
        </LpbButton>
      </div>
    </article>
  )
}
