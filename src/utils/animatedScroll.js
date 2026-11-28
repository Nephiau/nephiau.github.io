import { useEffect } from 'react'
import { animate } from 'animejs'

const reduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let current = null

function cancel() {
  if (current) {
    current.pause()
    current = null
  }
}

export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return

  if (reduced()) {
    el.scrollIntoView()
    return
  }

  cancel()
  const max = document.documentElement.scrollHeight - window.innerHeight
  const targetY =
    id === 'top' ? 0 : Math.min(el.getBoundingClientRect().top + window.scrollY - 72, max)
  const dist = Math.abs(targetY - window.scrollY)
  if (dist < 2) return

  const proxy = { y: window.scrollY }
  current = animate(proxy, {
    y: targetY,
    duration: Math.min(1400, Math.max(600, dist * 0.45)),
    ease: 'inOutQuart',
    onUpdate: () => window.scrollTo(0, proxy.y),
    onComplete: () => (current = null),
  })
}

/** Intercept all in-page anchor clicks and run them through the eased scroll. */
export function useAnimatedAnchors() {
  useEffect(() => {
    const onWheel = cancel
    const onTouchMove = cancel
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const href = a.getAttribute('href')
      if (href === '#') {
        // placeholder links shouldn't jump to top
        e.preventDefault()
        return
      }
      const id = href.slice(1)
      if (!document.getElementById(id)) return
      e.preventDefault()
      scrollToSection(id)
      history.replaceState(null, '', `#${id}`)
    }

    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('click', onClick)
    }
  }, [])
}
