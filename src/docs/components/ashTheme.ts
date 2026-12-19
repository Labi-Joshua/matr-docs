export type AshThemeValue = 'dark' | 'light' | 'system'

/** Resolves "system" to the visitor's OS preference so a preview can be scoped with data-theme. */
export function resolveAshTheme(value: AshThemeValue): 'dark' | 'light' {
  if (value !== 'system') return value
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
