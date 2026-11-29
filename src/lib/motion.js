import { animate, createTimeline, stagger, cubicBezier } from 'animejs'

export const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const EASE = cubicBezier(0.22, 1, 0.36, 1)

/**
 * Animate a list of elements into view exactly once, when the container
 * first intersects the viewport. Returns a cleanup function.
 */
export function revealOnView(container, selector, options = {}) {
  if (!container || reduceMotion()) return () => {}
  const nodes = container.querySelectorAll(selector)
  if (!nodes.length) return () => {}

  const { y = 14, duration = 620, staggerMs = 80, scaleFrom = 1 } = options

  const tl = createTimeline({ autoplay: false, defaults: { ease: EASE, duration } })
  tl.add(nodes, {
    opacity: [0, 1],
    translateY: [y, 0],
    scale: [scaleFrom, 1],
    delay: stagger(staggerMs),
  })

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          tl.play()
          io.disconnect()
          break
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )
  io.observe(container)

  return () => {
    io.disconnect()
    tl.revert()
  }
}

export { animate, createTimeline, stagger }
