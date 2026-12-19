// Sample content for the Brand docs previews (kept apart from the components so they stay fast-refresh friendly).

export interface BrandEmailContent {
  tag: string
  headline: string
  body: string
  button: string
  fallback: string
  /** Width of this email in Figma; the layout scales relative to the 562.814px reference width. */
  width: number
}

export const confirmEmail: BrandEmailContent = {
  width: 562.814,
  tag: 'Confirm email',
  headline: 'Confirm your email',
  body: 'Hi Ada, tap the button below to confirm your email and finish setting up your Matr Studio account.',
  button: 'Confirm email',
  fallback: 'Button not working? Paste this link into your browser: https://matrstudio.com/confirm/8f2c…',
}

export const resetEmail: BrandEmailContent = {
  width: 541.063,
  tag: 'Reset password',
  headline: 'Reset your password',
  body: 'We got a request to reset the password for ada@example.com. The link expires in 30 minutes. If this was not you, you can ignore this email.',
  button: 'Choose a new password',
  fallback: 'Button not working? Paste this link into your browser: https://matrstudio.com/reset/41ad…',
}

export interface BrandShareCardContent {
  tone: 'success' | 'primary'
  tag: string
  headline: string
  meta: string
}

export const pathCompletedCard: BrandShareCardContent = {
  tone: 'success',
  tag: 'Path completed',
  headline: 'Ada finished UI/UX Design Foundations',
  meta: '12 lessons · 8 hours · completed on Matr Studio',
}

export const newPathCard: BrandShareCardContent = {
  tone: 'primary',
  tag: 'New path',
  headline: 'Design Systems 101 is live',
  meta: 'A free, beginner-friendly path built from the best open resources',
}
