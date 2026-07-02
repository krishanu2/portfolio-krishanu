import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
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

    return () => trigger.kill()
  }, [])

  return null
}
