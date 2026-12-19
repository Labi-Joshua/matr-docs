import { useEffect, useRef, useState } from 'react'
import { MaskIcon } from './Icon'
import './IcoTile.css'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Clipboard API unavailable (insecure context / denied): fall back to a hidden textarea.
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch {
      return false
    }
  }
}

/** One icon in the library grid (Figma "Grid" tile 108×78): the glyph and its name; click copies the name. */
export function IcoTile({ name, src }: { name: string; src: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = async () => {
    if (!(await copyText(name))) return
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1300)
  }

  return (
    <button type="button" className={`ico-tile${copied ? ' is-copied' : ''}`} onClick={onClick} aria-label={`Copy icon name ${name}`}>
      <MaskIcon src={src} size={24} className="ico-tile__glyph" />
      <span className="ico-tile__name" aria-hidden="true">
        {copied ? 'copied' : name}
      </span>
      <span className="ico-tile__live" role="status">
        {copied ? `Copied ${name}` : ''}
      </span>
    </button>
  )
}
