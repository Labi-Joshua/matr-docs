export type TpaDevice = 'desktop' | 'tablet' | 'mobile'

/** Natural screen sizes used by the templates (they match the Layout & Grid breakpoints). */
export const TPA_SIZES: Record<TpaDevice, { width: number; height: number }> = {
  desktop: { width: 1920, height: 1024 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 430, height: 932 },
}
