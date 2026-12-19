import { useEffect, useRef, useState } from 'react'

/**
 * Tracks an element's width in pixels so a chart can lay itself out at the real size (text stays 12px at any width)
 * instead of scaling a fixed drawing. Attach `ref` to the element that holds the chart.
 */
export function useChtWidth<T extends HTMLElement>(initial = 480) {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(initial)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width) || initial))
    ro.observe(el)
    return () => ro.disconnect()
  }, [initial])

  return [ref, width] as const
}
