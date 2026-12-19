import type { ReactNode } from 'react'
import box from '../../assets/docs/components/alert/box.svg'
import cookie from '../../assets/docs/components/alert/cookie.svg'
import { AltAlert } from './AltAlert'
import type { AltTone, AltVariant } from './AltAlert'
import { MaskIcon } from './Icon'

export type AltBlockName =
  | 'cookie-policy'
  | 'beta-feature'
  | 'new-features'
  | 'session-timeout'
  | 'scheduled-maintenance'

interface BlockSpec {
  variant: AltVariant
  tone: AltTone
  lead: ReactNode
  title: string
  description: string
  action: string
}

const stroke = {
  width: 20,
  height: 20,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const SparklesIcon = () => (
  <svg {...stroke}>
    <path d="M10 3.5l1.5 3.8 3.8 1.5-3.8 1.5L10 14l-1.5-3.7L4.7 8.8l3.8-1.5L10 3.5ZM15.5 13.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4Z" />
  </svg>
)
const ClockIcon = () => (
  <svg {...stroke}>
    <circle cx="10" cy="10" r="7.25" />
    <path d="M10 5.8V10l2.8 1.6" />
  </svg>
)
const WrenchIcon = () => (
  <svg {...stroke}>
    <path d="M12.3 5.4a1 1 0 0 0 0 1.4l1.3 1.3a1 1 0 0 0 1.4 0l3-3a5 5 0 0 1-6.6 6.6l-5.8 5.8a1.8 1.8 0 0 1-2.5-2.5l5.8-5.8A5 5 0 0 1 15.4 2.3l-3.1 3.1Z" />
  </svg>
)

/** The ready-made alerts (Figma "Alert / Blocks" Variant). Copy for the last three is a placeholder: Figma lists the names only. */
const BLOCKS: Record<AltBlockName, BlockSpec> = {
  'cookie-policy': {
    variant: 'strong',
    tone: 'primary',
    lead: <MaskIcon src={cookie} size={20} />,
    title: 'Cookie Policy Updated',
    description: 'We’ve updated our cookie policy.',
    action: 'Review Changes',
  },
  'beta-feature': {
    variant: 'soft',
    tone: 'primary',
    lead: <MaskIcon src={box} size={20} />,
    title: 'Beta Feature',
    description: 'This feature is in beta and may change in the future',
    action: 'Try Out',
  },
  'new-features': {
    variant: 'soft-outline',
    tone: 'primary',
    lead: <SparklesIcon />,
    title: 'New Features Available',
    description: 'Learning paths and the Charts pages have just been updated.',
    action: 'See What’s New',
  },
  'session-timeout': {
    variant: 'soft',
    tone: 'neutral',
    lead: <ClockIcon />,
    title: 'Session Timeout',
    description: 'Your session will expire in 5 minutes. Save your work to avoid losing changes.',
    action: 'Extend Session',
  },
  'scheduled-maintenance': {
    variant: 'outline',
    tone: 'neutral',
    lead: <WrenchIcon />,
    title: 'Scheduled Maintenance',
    description: 'Matr Studio will be unavailable on Sunday from 02:00 to 04:00 UTC.',
    action: 'Learn More',
  },
}

/** Alert / Blocks (Figma "Alert / Blocks"): ready-made alerts for common notices. */
export function AltBlocks({
  variant = 'new-features',
  onAction,
  onDismiss,
}: {
  variant?: AltBlockName
  onAction?: () => void
  onDismiss?: () => void
}) {
  const b = BLOCKS[variant]
  return (
    <AltAlert
      variant={b.variant}
      tone={b.tone}
      leadSlot={b.lead}
      titleText={b.title}
      actions={[{ label: b.action, onClick: onAction }]}
      trialSlot={onDismiss ? true : false}
      onDismiss={onDismiss}
      underlineLinks
    >
      {b.description}
    </AltAlert>
  )
}
