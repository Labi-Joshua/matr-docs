import { Suspense, lazy } from 'react'
import Landing from './Landing'
import { usePath } from './router'

// The docs are code-split so the landing page stays light.
const DocsApp = lazy(() => import('./docs/DocsApp'))

export default function App() {
  const path = usePath()
  if (path === '/docs' || path.startsWith('/docs/')) {
    return (
      <Suspense fallback={null}>
        <DocsApp />
      </Suspense>
    )
  }
  return <Landing />
}
