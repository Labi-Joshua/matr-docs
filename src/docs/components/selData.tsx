import type { ReactNode } from 'react'
import { MaskIcon } from './Icon'
import boxIcon from '../../assets/docs/components/select/box.svg'

export interface SelOption {
  value: string
  label: string
  /** Optional leading visual (icon, avatar, flag chip...). */
  leading?: ReactNode
}

export type SelVariant = 'default' | 'icon' | 'user' | 'payment' | 'flag' | 'time'

const avatar = (initials: string) => (
  <span className="sel-lead sel-lead--avatar" aria-hidden="true">
    {initials}
  </span>
)

const flag = (code: string) => (
  <span className="sel-lead sel-lead--flag" aria-hidden="true">
    {code}
  </span>
)

const card = (
  <svg className="sel-lead" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
    <path d="M2.5 8.5h15" />
  </svg>
)

const clock = (
  <svg className="sel-lead" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="10" cy="10" r="7" />
    <path d="M10 6v4l2.5 1.5" />
  </svg>
)

const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'].map((label, i) => ({ value: `item-${i + 1}`, label }))

/** Options each Select variant ships with in the docs (a real app passes its own `options`). */
export const selPresets: Record<SelVariant, SelOption[]> = {
  default: items,
  icon: items,
  user: [
    { value: 'ada', label: 'Ada Lovelace', leading: avatar('AL') },
    { value: 'tobi', label: 'Tobi Adeyemi', leading: avatar('TA') },
    { value: 'kemi', label: 'Kemi Okafor', leading: avatar('KO') },
    { value: 'leo', label: 'Leo Martins', leading: avatar('LM') },
  ],
  payment: [
    { value: 'visa', label: 'Visa •••• 4242', leading: card },
    { value: 'mastercard', label: 'Mastercard •••• 1881', leading: card },
    { value: 'verve', label: 'Verve •••• 0917', leading: card },
  ],
  flag: [
    { value: 'ng', label: 'Nigeria', leading: flag('NG') },
    { value: 'gh', label: 'Ghana', leading: flag('GH') },
    { value: 'ke', label: 'Kenya', leading: flag('KE') },
    { value: 'za', label: 'South Africa', leading: flag('ZA') },
  ],
  time: ['09:00 AM', '10:30 AM', '01:00 PM', '03:30 PM', '05:00 PM'].map((label) => ({
    value: label,
    label,
    leading: clock,
  })),
}

/** The leading visual shown in the closed field itself (the "With Icon" variant uses a box icon). */
export const selFieldLeading = (variant: SelVariant): ReactNode =>
  variant === 'icon' ? <MaskIcon src={boxIcon} size={20} className="sel-lead" /> : null

export const multiOptions = ['amy123@gmail.com', 'ada@matrstudio.com', 'tobi@matrstudio.com', 'kemi@matrstudio.com']
