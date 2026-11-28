import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

/**
 * Attach to a section root; every [data-reveal] child fades/slides in the
 * first time it enters the viewport, with a small cascade based on its
 * position in the section. Disabled when the user prefers reduced motion.
 */
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll('[data-reveal]'))
    if (targets.length === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    targets.forEach((t, i) => {
      t.style.opacity = '0'
      t.dataset.revealIndex = String(i % 8)
    })

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          io.unobserve(entry.target)
          animate(entry.target, {
            opacity: [0, 1],
            translateY: [24, 0],
            duration: 700,
            delay: 70 * Number(entry.target.dataset.revealIndex),
            ease: 'outQuad',
            onComplete: () => {
              // drop the inline transform so Tailwind hover transforms work
              entry.target.style.transform = ''
            },
          })
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )

    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return ref
}
