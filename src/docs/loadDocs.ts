/** Loader for the docs shell (also called early on hover/touch of a docs link so navigation feels instant). */
let started: Promise<unknown> | null = null
export const loadDocsApp = () => import('./DocsApp')
export function prefetchDocs() {
  started ??= loadDocsApp().catch(() => {
    started = null
  })
}
