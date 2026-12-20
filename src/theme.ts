import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const KEY = 'matr-theme'
const listeners = new Set<() => void>()

/** Light is the default until the visitor picks a theme (keep in sync with the script in index.html). */
const DEFAULT_THEME: Theme = 'light'

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

export function getTheme(): Theme {
  const attr = document.documentElement.dataset.theme
  return attr === 'light' || attr === 'dark' ? attr : stored() ?? DEFAULT_THEME
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* storage unavailable — theme still applies for this session */
  }
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

/** Current theme; re-renders when it changes. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => DEFAULT_THEME)
}

/** Pick a themed value, e.g. `const src = useThemed(darkPng, lightPng)`. */
export function useThemed<T>(dark: T, light: T): T {
  return useTheme() === 'light' ? light : dark
}
