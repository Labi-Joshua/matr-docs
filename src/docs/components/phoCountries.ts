// Countries offered by the Phone Number field's picker. `dial` is the calling code without the plus.
export interface PhoCountry {
  code: string
  name: string
  dial: string
}

export const phoCountries: PhoCountry[] = [
  { code: 'us', name: 'United States', dial: '1' },
  { code: 'ca', name: 'Canada', dial: '1' },
  { code: 'gb', name: 'United Kingdom', dial: '44' },
  { code: 'ng', name: 'Nigeria', dial: '234' },
  { code: 'gh', name: 'Ghana', dial: '233' },
  { code: 'ke', name: 'Kenya', dial: '254' },
  { code: 'za', name: 'South Africa', dial: '27' },
  { code: 'in', name: 'India', dial: '91' },
  { code: 'de', name: 'Germany', dial: '49' },
  { code: 'fr', name: 'France', dial: '33' },
]

export const findCountry = (code: string) => phoCountries.find((c) => c.code === code) ?? phoCountries[0]

/** Group national digits for display: NANP numbers as (555) 123-4567, everything else in blocks of 3-3-4. */
export function formatPhoneDigits(digits: string, dial: string) {
  const d = digits.slice(0, dial === '1' ? 10 : 12)
  if (dial === '1') {
    if (d.length <= 3) return d
    if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`
    return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
  }
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6)].filter(Boolean).join(' ')
}
