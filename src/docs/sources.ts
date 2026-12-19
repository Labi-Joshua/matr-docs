// Lazy access to this repository's own source files, for the "source" code panels on the docs pages.
// Each file becomes its own tiny chunk that is only fetched when someone opens that tab, so the docs bundle stays small.
// Paths are relative to src/, e.g. 'docs/components/DocButton.tsx', 'components/Button.tsx', 'theme.ts'.

const modules = import.meta.glob(
  [
    './components/*.{ts,tsx,css}',
    './pages/**/*.{ts,tsx,css}',
    '../components/*.{ts,tsx,css}',
    '../hooks/*.ts',
    '../styles/*.css',
    '../theme.ts',
    '../router.ts',
  ],
  { query: '?raw', import: 'default' },
) as Record<string, () => Promise<string>>

function keyFor(path: string) {
  return path.startsWith('docs/') ? `./${path.slice('docs/'.length)}` : `../${path}`
}

/** True when the repo has this source file (use to catch typos in a page's file list). */
export const hasSource = (path: string) => keyFor(path) in modules

/** Loads a source file's text (rejects if the path is unknown). */
export function loadSource(path: string): Promise<string> {
  const load = modules[keyFor(path)]
  return load ? load() : Promise.reject(new Error(`No source file at src/${path}`))
}
