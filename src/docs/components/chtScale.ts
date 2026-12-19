// Shared helpers for the chart components: series colours, "nice" axis scales and ring-segment geometry.

export type ChtColor = 'primary' | 'blue' | 'green' | 'amber' | 'purple' | 'neutral'

/** Series colours. Primary orange is the main series; Blue and Amber are supporting series. */
export const CHT_COLORS: Record<ChtColor, string> = {
  primary: 'var(--primary-key)',
  blue: '#4755eb',
  green: '#13ae13',
  amber: '#ffaa00',
  purple: '#803df5',
  neutral: 'var(--text-tertiary)',
}

/** 1200 -> "1.2k", 40 -> "40". */
export function formatCompact(n: number) {
  if (Math.abs(n) >= 1000) {
    const k = n / 1000
    return `${Number.isInteger(k) ? k : +k.toFixed(1)}k`
  }
  return String(n)
}

/** Rounds a maximum up to a "nice" axis end and returns evenly spaced ticks (about `count` gridlines above zero). */
export function niceScale(max: number, count = 4) {
  const rough = Math.max(max, 1) / count
  const pow = 10 ** Math.floor(Math.log10(rough))
  const f = rough / pow
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow
  const top = Math.ceil(max / step) * step
  return { step, max: top, ticks: Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step) }
}

const r3 = (n: number) => Math.round(n * 1000) / 1000

/** Point on a circle; 0° is 12 o'clock and angles run clockwise. */
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180
  return [r3(cx + r * Math.cos(a)), r3(cy + r * Math.sin(a))]
}

/** SVG path for one donut segment between two angles (straight radial cuts). */
export function ringSegment(cx: number, cy: number, rOuter: number, rInner: number, startDeg: number, endDeg: number) {
  const [x1, y1] = polar(cx, cy, rOuter, startDeg)
  const [x2, y2] = polar(cx, cy, rOuter, endDeg)
  const [x3, y3] = polar(cx, cy, rInner, endDeg)
  const [x4, y4] = polar(cx, cy, rInner, startDeg)
  const large = endDeg - startDeg > 180 ? 1 : 0
  return `M${x1} ${y1}A${rOuter} ${rOuter} 0 ${large} 1 ${x2} ${y2}L${x3} ${y3}A${rInner} ${rInner} 0 ${large} 0 ${x4} ${y4}Z`
}
