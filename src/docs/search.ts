import { findPage } from './nav'
import { DOCS } from './paths'
import { getSearchEntries } from './searchIndex'
import type { SearchEntry } from './searchIndex'

export interface SearchGroup {
  label: string
  items: SearchEntry[]
}

export const tokenize = (query: string) => query.trim().toLowerCase().split(/\s+/).filter(Boolean)

const MAX_RESULTS = 30

/** Score one entry for the query tokens; 0 means "does not match" (every token must match somewhere). */
function score(entry: SearchEntry, tokens: string[]) {
  const title = entry.title.toLowerCase()
  const subtitle = entry.subtitle.toLowerCase()
  const section = entry.sectionLabel.toLowerCase()
  let total = 0
  for (const t of tokens) {
    let s = 0
    if (title.startsWith(t)) s = 100
    else if (new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(title)) s = 80
    else if (title.includes(t)) s = 60
    else if (subtitle.includes(t)) s = 30
    else if (section.includes(t)) s = 20
    if (!s) return 0
    total += s
  }
  let result = total / tokens.length
  if (title === tokens.join(' ')) result += 40
  if (entry.kind === 'page') result += 5
  return result
}

/** Filter + rank entries and group them by section (the group with the best match first), like the Figma design. */
export function search(query: string): SearchGroup[] {
  const tokens = tokenize(query)
  if (!tokens.length) return []
  const scored = getSearchEntries()
    .map((entry) => ({ entry, s: score(entry, tokens) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s || a.entry.title.localeCompare(b.entry.title))
    .slice(0, MAX_RESULTS)

  const groups = new Map<string, SearchGroup>()
  for (const { entry } of scored) {
    const group = groups.get(entry.sectionLabel) ?? { label: entry.sectionLabel, items: [] }
    group.items.push(entry)
    groups.set(entry.sectionLabel, group)
  }
  return [...groups.values()]
}

/** Split text into plain and matched runs so matches can be highlighted. */
export function highlightRuns(text: string, tokens: string[]) {
  if (!tokens.length) return [{ text, match: false }]
  const lower = text.toLowerCase()
  const flags = new Array<boolean>(text.length).fill(false)
  for (const t of tokens) {
    let from = 0
    for (;;) {
      const i = lower.indexOf(t, from)
      if (i === -1) break
      for (let k = i; k < i + t.length; k++) flags[k] = true
      from = i + t.length
    }
  }
  const runs: { text: string; match: boolean }[] = []
  for (let i = 0; i < text.length; i++) {
    const last = runs[runs.length - 1]
    if (last && last.match === flags[i]) last.text += text[i]
    else runs.push({ text: text[i], match: flags[i] })
  }
  return runs
}

// ---- Recent pages (localStorage, tolerant of storage being unavailable) ----

const RECENT_KEY = 'matr-docs:recent'
const RECENT_MAX = 5

function readRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((p): p is string => typeof p === 'string') : []
  } catch {
    return []
  }
}

/** Remember a visited docs page so it can show up under "Recent". */
export function recordVisit(path: string) {
  if (!findPage(path)) return
  try {
    const next = [path, ...readRecent().filter((p) => p !== path)].slice(0, RECENT_MAX + 1)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    /* storage unavailable: recents just won't persist */
  }
}

const POPULAR = [DOCS.introduction, DOCS.usingTheSystem, DOCS.colors, DOCS.typography, DOCS.button, DOCS.charts, DOCS.appShell, DOCS.signIn]

/** What to show before anything is typed: recently visited pages (not the current one) and popular pages. */
export function suggestions(currentPath: string): SearchGroup[] {
  const byPath = (path: string) => getSearchEntries().find((e) => e.kind === 'page' && e.path === path)
  const recent = readRecent()
    .filter((p) => p !== currentPath)
    .map(byPath)
    .filter((e): e is SearchEntry => !!e)
    .slice(0, RECENT_MAX)
  const recentPaths = new Set(recent.map((e) => e.path))
  const popular = POPULAR.filter((p) => p !== currentPath && !recentPaths.has(p))
    .map(byPath)
    .filter((e): e is SearchEntry => !!e)
  const groups: SearchGroup[] = []
  if (recent.length) groups.push({ label: 'Recent', items: recent })
  if (popular.length) groups.push({ label: 'Popular', items: popular })
  return groups
}
