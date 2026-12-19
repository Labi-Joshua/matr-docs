import { useEffect, useSyncExternalStore } from 'react'

// A tiny History-API router (no dependency): path-based pages, links that navigate without a reload,
// and #hash links that scroll to an element after navigation.

const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener('popstate', cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('popstate', cb)
  }
}

/** Current pathname without a trailing slash ('/' for the landing page). */
export const getPath = () => window.location.pathname.replace(/\/+$/, '') || '/'

/** Current path; components re-render when it changes. */
export function usePath() {
  return useSyncExternalStore(subscribe, getPath, () => '/')
}

export const isExternal = (to: string) => /^(https?:)?\/\/|^mailto:|^tel:/.test(to)

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace('#', ''))
  if (!id) return false
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return !!el
}

export function navigate(to: string, opts: { replace?: boolean } = {}) {
  const url = new URL(to, window.location.origin)
  const samePage = url.pathname === window.location.pathname
  window.history[opts.replace ? 'replaceState' : 'pushState']({}, '', url.pathname + url.search + url.hash)
  listeners.forEach((l) => l())
  if (url.hash) {
    // wait for the new page to render, then jump to the section
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(url.hash)))
  } else if (!samePage) {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }
}

/** Scroll to the URL hash when a page first mounts with one (e.g. a shared #section link). */
export function useScrollToHashOnMount() {
  useEffect(() => {
    if (window.location.hash) requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(window.location.hash)))
  }, [])
}
