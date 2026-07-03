import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectCardInner from './ProjectCard'

gsap.registerPlugin(ScrollTrigger)

// Desktop-only GSAP ScrollTrigger pin: the section pins to the viewport
// while vertical scroll drives a horizontal translateX on the card track,
// closest analog to Trionn's pinned "Selected Work" rail. ProductLab.jsx
// only mounts this on desktop + !reducedMotion + !lowPower, and gsap's own
// matchMedia below is a second, independent safety net that tears the pin
// down automatically if the viewport is resized under 1024px while mounted.
export default function ProductRail({ projects }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px)', () => {
        const section = sectionRef.current
        const track = trackRef.current
        if (!section || !track) return

        const distance = track.scrollWidth - section.offsetWidth
        if (distance <= 0) return // everything already fits — no pin needed

        const tween = gsap.to(track, {
          x: -distance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => '+=' + distance,
            invalidateOnRefresh: true,
          },
        })

        // Inserting a pin-spacer changes total document height, which the
        // whole-page ScrollTrigger in NightFlightController ('bottom bottom')
        // measures against for the night-to-dawn progress — force everything
        // to re-measure now that the DOM has grown.
        ScrollTrigger.refresh()

        return () => tween.scrollTrigger?.kill()
      })

      return () => mm.revert()
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    // Full-bleed breakout from the section's max-w-[1100px] container, so
    // the rail actually has room to scroll horizontally.
    <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen mt-12">
      <section ref={sectionRef} className="relative h-screen overflow-hidden flex items-center">
        <div ref={trackRef} className="flex gap-6 pl-[6vw] pr-[12vw] will-change-transform">
          {projects.map((p) => (
            <div key={p.name} className="shrink-0 w-[36vw] max-w-[420px] h-[64vh] max-h-[560px]">
              <ProjectCardInner p={p} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
