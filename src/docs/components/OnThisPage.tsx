import { useEffect, useState } from 'react'
import { navigate } from '../../router'
import './OnThisPage.css'

export interface TocItem {
  id: string
  label: string
}

/** Offset (px) from the top of the viewport at which a heading counts as "current" (sticky header + breathing room). */
const SPY_OFFSET = 140

/** Right-hand "On this page" list (Figma 12:10398) with scroll-spy: the section in view gets the orange marker. */
export function OnThisPage({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    if (!items.length) return
    let frame = 0
    const update = () => {
      frame = 0
      let current = items[0].id
      for (const item of items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = item.id
      }
      // At the very bottom of the page the last section is current even if its heading never reaches the offset.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1].id
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  if (!items.length) return null
  return (
    <nav className="docs-toc" aria-label="On this page">
      <p className="docs-toc__title">On this page</p>
      <ul className="docs-toc__list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`docs-toc__link${item.id === active ? ' is-active' : ''}`}
              aria-current={item.id === active ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault()
                setActive(item.id)
                navigate(`${window.location.pathname}#${item.id}`)
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
