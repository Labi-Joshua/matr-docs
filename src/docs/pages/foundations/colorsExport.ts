// Builds downloadable files from the colour tokens documented on the Colors page (the same data the swatches use,
// so the downloads always match what's on screen).
import { background, border, primary, states, text, utility } from './colors.data'
import type { ColorToken } from './colors.data'

export type ColorExportFormat = 'css' | 'json' | 'csv'

export const allColorTokens: ColorToken[] = [...primary, ...background, ...text, ...border, ...states, ...utility]

/** Figma variable name -> CSS custom property, e.g. 'state/success/key' -> '--state-success-key'. */
export const cssVarName = (variable: string) => `--${variable.trim().replace(/[\s/]+/g, '-').toLowerCase()}`

function toCss(tokens: ColorToken[]) {
  const block = (selector: string, mode: 'light' | 'dark') =>
    `${selector} {\n${tokens.map((t) => `  ${cssVarName(t.variable)}: ${t[mode]};`).join('\n')}\n}`
  return [
    '/* Matr Studio Design System: colour tokens (hex). Light is the default; dark applies under [data-theme="dark"]. */',
    block(':root', 'light'),
    '',
    block(':root[data-theme="dark"]', 'dark'),
    '',
  ].join('\n')
}

function toJson(tokens: ColorToken[]) {
  const out: Record<string, { light: string; dark: string }> = {}
  for (const t of tokens) out[t.variable] = { light: t.light, dark: t.dark }
  return JSON.stringify(out, null, 2) + '\n'
}

function toCsv(tokens: ColorToken[]) {
  const rows = tokens.map((t) => [t.variable, cssVarName(t.variable), t.light, t.dark].join(','))
  return ['variable,css_variable,light,dark', ...rows, ''].join('\n')
}

const MIME: Record<ColorExportFormat, string> = {
  css: 'text/css',
  json: 'application/json',
  csv: 'text/csv',
}

/** File text for a format. */
export function buildColorFile(format: ColorExportFormat, tokens: ColorToken[] = allColorTokens) {
  return format === 'css' ? toCss(tokens) : format === 'json' ? toJson(tokens) : toCsv(tokens)
}

/** Triggers a browser download of the colour tokens in the chosen format. */
export function downloadColors(format: ColorExportFormat, tokens: ColorToken[] = allColorTokens) {
  const blob = new Blob([buildColorFile(format, tokens)], { type: `${MIME[format]};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `matr-studio-colors.${format}`
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
