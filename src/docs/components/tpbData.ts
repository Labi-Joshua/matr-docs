// Shared constants for the template screens.

export type TpbDevice = 'desktop' | 'tablet' | 'mobile'

/** Natural screen sizes: desktop 1920×1024, tablet 768×1024, mobile 430×932. */
export const deviceSize: Record<TpbDevice, { width: number; height: number }> = {
  desktop: { width: 1920, height: 1024 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 430, height: 932 },
}

/** Password requirements shown on the New Password screens. */
export const passwordRules = [
  { id: 'len', label: 'At least 8 Characters', test: (v: string) => v.length >= 8 },
  { id: 'num', label: 'At least 1 Number', test: (v: string) => /\d/.test(v) },
  { id: 'low', label: 'At least 1 lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { id: 'up', label: 'At least 1 uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
]
