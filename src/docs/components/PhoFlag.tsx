import type { ReactNode } from 'react'
import flagUs from '../../assets/docs/components/phone-number/flag-a.svg'
import flagUsOutlined from '../../assets/docs/components/phone-number/flag-b.svg'

// Small 20×14 flags in the style of Figma's "Country Flags": a rounded rectangle on a 20×20 square, hairline edge.
// The United States uses the exported Figma artwork; the rest are simple geometric redraws.
const art: Record<string, ReactNode> = {
  gb: (
    <>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0 60 30M60 0 0 30" stroke="#C8102E" strokeWidth="2" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </>
  ),
  ng: (
    <>
      <rect width="30" height="20" fill="#008751" />
      <rect x="10" width="10" height="20" fill="#fff" />
    </>
  ),
  ca: (
    <>
      <rect width="40" height="20" fill="#fff" />
      <rect width="10" height="20" fill="#D52B1E" />
      <rect x="30" width="10" height="20" fill="#D52B1E" />
      <path d="M20 4 22.6 9 26 8 24.4 12.2 26.6 13.2 20.8 14.4 21 17.2H19L19.2 14.4 13.4 13.2 15.6 12.2 14 8 17.4 9Z" fill="#D52B1E" />
    </>
  ),
  gh: (
    <>
      <rect width="30" height="20" fill="#FCD116" />
      <rect width="30" height="6.7" fill="#CE1126" />
      <rect y="13.3" width="30" height="6.7" fill="#006B3F" />
      <path d="m15 7.3 1.1 3.3h3.4l-2.8 2 1.1 3.3L15 14l-2.8 2 1.1-3.3-2.8-2h3.4Z" fill="#000" />
    </>
  ),
  ke: (
    <>
      <rect width="30" height="20" fill="#000" />
      <rect y="6" width="30" height="8" fill="#BB0000" />
      <rect y="13.5" width="30" height="6.5" fill="#006600" />
      <rect y="5.5" width="30" height="1" fill="#fff" />
      <rect y="13.5" width="30" height="1" fill="#fff" />
      <ellipse cx="15" cy="10" rx="2.6" ry="4.6" fill="#BB0000" stroke="#fff" strokeWidth="0.8" />
    </>
  ),
  za: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="10" fill="#DE3831" />
      <rect y="10" width="30" height="10" fill="#002395" />
      <path d="M0 0 12 10 0 20Z" fill="#000" />
      <path d="M0 3.4 9.2 10 0 16.6M9.2 10H30" stroke="#fff" strokeWidth="6" fill="none" />
      <path d="M0 3.4 9.2 10 0 16.6M9.2 10H30" stroke="#007A4D" strokeWidth="3.4" fill="none" />
      <path d="M0 0 12 10 0 20Z" fill="none" stroke="#FFB612" strokeWidth="1.4" />
    </>
  ),
  in: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.7" fill="#FF9933" />
      <rect y="13.3" width="30" height="6.7" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.9" />
    </>
  ),
  de: (
    <>
      <rect width="30" height="20" fill="#FFCE00" />
      <rect width="30" height="6.7" fill="#000" />
      <rect y="6.7" width="30" height="6.7" fill="#DD0000" />
    </>
  ),
  fr: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="10" height="20" fill="#0055A4" />
      <rect x="20" width="10" height="20" fill="#EF4135" />
    </>
  ),
}

// viewBox of each drawing above
const box: Record<string, [number, number]> = { gb: [60, 30], ca: [40, 20] }

interface PhoFlagProps {
  code: string
  /** Use the outlined United States artwork (Figma "With Country Code"); other countries always have a hairline. */
  outlined?: boolean
  size?: number
}

export function PhoFlag({ code, outlined = false, size = 20 }: PhoFlagProps) {
  if (code === 'us') {
    return <img className="pho-flag" src={outlined ? flagUsOutlined : flagUs} alt="" width={size} height={size} draggable={false} />
  }
  const [w, h] = box[code] ?? [30, 20]
  const id = `pho-flag-${code}`
  return (
    <svg className="pho-flag" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <rect x="0" y="3.45" width="20" height="13.1" rx="0.35" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <svg x="0" y="3.45" width="20" height="13.1" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {art[code]}
        </svg>
      </g>
      <rect x="0.13" y="3.58" width="19.74" height="12.84" rx="0.3" stroke="#717784" strokeOpacity="0.55" strokeWidth="0.27" />
    </svg>
  )
}
