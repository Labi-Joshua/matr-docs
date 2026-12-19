// Plain-Date helpers shared by the Calendar and Date Picker docs demos (no date library).

export const CAL_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
export const CAL_WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
export const CAL_WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate()

/** Add months, clamping the day (31 Jan + 1 month = 28/29 Feb). */
export const addMonths = (d: Date, n: number) => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1)
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), daysInMonth(t.getFullYear(), t.getMonth())))
}

export const sameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()

export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`

/** The weeks shown for a month: always at least five rows (as in the design), padded with neighbouring-month days. */
export function monthGrid(month: Date, minWeeks = 5): Date[][] {
  const first = startOfMonth(month)
  const offset = first.getDay()
  const weeks = Math.max(minWeeks, Math.ceil((offset + daysInMonth(first.getFullYear(), first.getMonth())) / 7))
  return Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(first, w * 7 + d - offset)))
}

/** "Feb 8, 2026" */
export const formatDate = (d: Date) => `${CAL_MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}`

/** "February 8, 2026" (for assistive tech) */
export const formatDateLong = (d: Date) => `${CAL_MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`

/** Digits typed so far -> "mm / dd / yyyy" (partial input keeps its separators). */
export function maskDate(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8)
  const mm = digits.slice(0, 2)
  const dd = digits.slice(2, 4)
  const yyyy = digits.slice(4, 8)
  let out = mm
  if (digits.length >= 2) out += ' / ' + dd
  if (digits.length >= 4) out += ' / ' + yyyy
  return out
}

/** Parse "mm / dd / yyyy" into a real date, or null when incomplete or not a real calendar day. */
export function parseMaskedDate(text: string): Date | null {
  const m = /^(\d{2}) \/ (\d{2}) \/ (\d{4})$/.exec(text.trim())
  if (!m) return null
  const [mm, dd, yyyy] = [Number(m[1]), Number(m[2]), Number(m[3])]
  if (mm < 1 || mm > 12 || yyyy < 1000) return null
  const d = new Date(yyyy, mm - 1, dd)
  return d.getMonth() === mm - 1 && d.getDate() === dd ? d : null
}

export const maskedFromDate = (d: Date) =>
  `${String(d.getMonth() + 1).padStart(2, '0')} / ${String(d.getDate()).padStart(2, '0')} / ${d.getFullYear()}`
