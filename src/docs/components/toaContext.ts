import { createContext, useContext } from 'react'
import type { AltTone } from './AltAlert'

export interface ToastOptions {
  title: string
  description?: string
  tone?: AltTone
  /** Milliseconds before the toast closes itself (default 5000, 0 keeps it until dismissed). */
  duration?: number
  /** Label of an optional action button; clicking it runs `onAction` and closes the toast. */
  actionLabel?: string
  onAction?: () => void
}

export interface ToastApi {
  show: (options: ToastOptions) => number
  dismiss: (id: number) => void
}

export const ToastContext = createContext<ToastApi | null>(null)

/** Show toasts from anywhere inside <ToaProvider>. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext)
  if (!api) throw new Error('useToast must be used inside <ToaProvider>')
  return api
}
