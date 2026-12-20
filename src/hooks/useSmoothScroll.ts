import { useEffect } from 'react'

// Inertial ("Lenis-style") wheel scrolling for the landing page: wheel input moves a target position and the page
// eases toward it on every frame. Everything else stays native: keyboard, scrollbar drag, anchors, touch, nested
// scrollers (carousels, code blocks), pinch-zoom and horizontal swipes. It is off for reduced motion, and it stands
// down while the mobile menu has locked the page. It only ever reacts to wheel events, so real touch scrolling (which
// sends none) keeps its native momentum, while a mouse wheel in a narrow window or phone emulation is eased too.

/** Time constant of the easing in ms: smaller feels snappier, larger feels floatier. */
const EASE_MS = 110
/** Below this distance (px) the animation snaps to the target and stops. */
const SETTLE_PX = 0.4

const LINE_PX = 40

/** True when the wheel event should be left to an element that can itself scroll vertically in that direction. */
function scrollsNatively(el: EventTarget | null, deltaY: number): boolean {
  let node = el instanceof Element ? el : null
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = getComputedStyle(node)
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
      const atTop = node.scrollTop <= 0
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true
    }
    node = node.parentElement
  }
  return false
}

export function useSmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return

    const root = document.documentElement
    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight)
    const clamp = (y: number) => Math.min(Math.max(y, 0), maxScroll())
    const jump = (y: number) => window.scrollTo({ top: y, behavior: 'instant' })

    let target = window.scrollY
    let current = target
    let raf = 0
    let last = 0

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      current += (target - current) * (1 - Math.exp(-dt / EASE_MS))
      if (Math.abs(target - current) < SETTLE_PX) {
        current = target
        raf = 0
      } else {
        raf = requestAnimationFrame(tick)
      }
      jump(current)
    }

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return
      if (document.body.style.overflow === 'hidden' || root.style.overflow === 'hidden') return
      if (scrollsNatively(e.target, e.deltaY)) return

      const unit = e.deltaMode === 1 ? LINE_PX : e.deltaMode === 2 ? window.innerHeight : 1
      e.preventDefault()
      if (!raf) {
        current = window.scrollY
        target = current
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
      target = clamp(target + e.deltaY * unit)
    }

    // Keep in step with scrolling we did not cause (keyboard, scrollbar, anchors, the footer's back-to-top, resize).
    const sync = () => {
      if (raf) return
      current = window.scrollY
      target = current
    }
    const onResize = () => {
      target = clamp(target)
      sync()
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
}
