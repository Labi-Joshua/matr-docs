import './AshIconButton.css'

const GLYPHS = {
  bell: <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
}

interface AshIconButtonProps {
  icon: keyof typeof GLYPHS
  label: string
  /** Shows the primary unread dot. */
  unread?: boolean
  onClick?: () => void
}

/** Square 40px top-bar icon button (notifications, menu), with an optional unread dot. */
export function AshIconButton({ icon, label, unread = false, onClick }: AshIconButtonProps) {
  return (
    <button type="button" className="ash ash-iconbtn" aria-label={unread ? `${label}, unread` : label} onClick={onClick}>
      <svg className="ash-iconbtn__glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {GLYPHS[icon]}
      </svg>
      {unread && <span className="ash-iconbtn__dot" aria-hidden="true" />}
    </button>
  )
}
