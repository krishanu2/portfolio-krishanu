import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { applyThemeAt } from '../utils/theme'
import { scrollState } from '../utils/scrollProgress'

gsap.registerPlugin(ScrollTrigger)

export default function NightFlightController() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      scrollState.reducedMotion = true
      scrollState.value = 0.35
      applyThemeAt(0.35)
      return
    }

    applyThemeAt(0)

    // Lenis is cheap (just RAF-driven scroll interpolation, not 3D render work),
    // so unlike the star/building counts it runs on every device — only
    // prefers-reduced-motion (handled above) skips it.
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollState.value = self.progress
        applyThemeAt(self.progress)
      },
    })

    return () => {
      trigger.kill()
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}
