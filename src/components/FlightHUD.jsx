import { useEffect, useRef } from 'react'
import { scrollState } from '../utils/scrollProgress'

// Persistent corner readout, distinct from Hero's own top HUD bar (which
// scrolls away with Hero) — the site's own answer to a generic scroll
// progress bar, staying on-theme with the flight/altitude metaphor.
// Mutates the DOM directly via RAF (no React re-renders per frame), matching
// the pattern Hero already uses for its ALT readout.
export default function FlightHUD({ className = '' }) {
  const wrapRef = useRef(null)
  const altRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const render = (v) => {
      if (altRef.current) altRef.current.textContent = Math.round((1 - v) * 9400).toLocaleString() + 'ft'
      if (barRef.current) barRef.current.style.transform = `scaleY(${v})`
      // Fades in once the user has scrolled a little past Hero, so it
      // doesn't visually compete with Hero's own HUD bar up top.
      if (wrapRef.current) wrapRef.current.style.opacity = String(Math.min(1, v * 6))
    }

    if (scrollState.reducedMotion) {
      render(scrollState.value)
      return
    }

    let raf
    const tick = () => {
      render(scrollState.value)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      ref={wrapRef}
      className={`fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-3 pointer-events-none ${className}`}
      style={{ opacity: 0 }}
      aria-hidden="true"
    >
      <div className="text-right">
        <p className="text-[9px] uppercase tracking-[0.25em]" style={{ color: 'var(--text-muted)' }}>
          Alt
        </p>
        <p ref={altRef} className="font-display text-sm" style={{ color: 'var(--accent-gold)', fontVariantNumeric: 'tabular-nums' }}>
          9,400ft
        </p>
      </div>
      <div className="relative w-px h-14 overflow-hidden" style={{ background: 'var(--border-subtle)' }}>
        <div
          ref={barRef}
          className="absolute inset-x-0 bottom-0 top-0 origin-bottom"
          style={{ background: 'var(--accent-gold)', transform: 'scaleY(0)' }}
        />
      </div>
    </div>
  )
}
