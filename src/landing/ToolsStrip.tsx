import type { CSSProperties } from 'react'
import figma from '../assets/landing/tools/figma.svg'
import github from '../assets/landing/tools/github.svg'
import vercel from '../assets/landing/tools/vercel.svg'
import tailwind from '../assets/landing/tools/tailwind-fill.svg'
import next from '../assets/landing/tools/next-fill.svg'
import './ToolsStrip.css'

// Figma "Tools strip" 193:18386 (dark) / 149:7656 (light) / 195:9822 (phones). The logo files are single-colour
// marks, so they are drawn as masks filled with the theme text colour (white in dark, charcoal in light).
const TOOLS = [
  { name: 'Figma', src: figma, shape: 'full' },
  { name: 'GitHub', src: github, shape: 'full' },
  { name: 'Vercel', src: vercel, shape: 'full' },
  { name: 'Tailwind CSS', src: tailwind, shape: 'wide' },
  { name: 'Next.js', src: next, shape: 'round' },
] as const

export function ToolsStrip() {
  return (
    <section className="ltools">
      <p className="ltools__caption">Built for the tools your team already uses</p>
      <ul className="ltools__logos">
        {TOOLS.map((t) => (
          <li key={t.name} className="ltools__logo">
            <span className="ltools__box" aria-hidden="true">
              <span
                className={`ltools__mark ltools__mark--${t.shape}`}
                style={{ '--mask': `url("${t.src}")` } as CSSProperties}
              />
            </span>
            <span className="ltools__name">{t.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
