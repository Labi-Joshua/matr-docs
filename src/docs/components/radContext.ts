import { createContext } from 'react'

/** State shared by the radios inside a RadGroup: one `name` (so the browser gives arrow-key navigation) and the value. */
export interface RadGroupState {
  name: string
  value: string | null
  onChange: (value: string) => void
}

export const RadGroupContext = createContext<RadGroupState | null>(null)
