import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const wrapRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || prefersReducedMotion) return

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    let raf = null
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let curX = x
    let curY = y

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      const target = e.target
      setHovering(Boolean(target.closest('a, button, [role="button"], [data-cursor-hover]')))
    }

    const render = () => {
      curX += (x - curX) * 0.3
      curY += (y - curY) * 0.3
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  if (!enabled) return null

  const size = hovering ? 34 : 20
  const tick = hovering ? 7 : 4
  const gap = hovering ? 3 : 2

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none transition-[width,height] duration-200 ease-out"
      style={{ width: size, height: size }}
    >
      <span
        className="absolute rounded-full transition-all duration-200"
        style={{
          inset: 0,
          border: `1.5px solid var(--accent-gold)`,
          opacity: hovering ? 1 : 0.85,
          boxShadow: hovering ? '0 0 14px 2px var(--accent-gold)' : '0 0 6px 1px var(--accent-gold)',
        }}
      />
      <span
        className="absolute rounded-full"
        style={{ left: '50%', top: '50%', width: 3, height: 3, background: 'var(--accent-gold)', transform: 'translate(-50%, -50%)' }}
      />
      {[0, 90, 180, 270].map((deg) => (
        <span
          key={deg}
          className="absolute bg-current transition-all duration-200"
          style={{
            color: 'var(--accent-gold)',
            background: 'var(--accent-gold)',
            width: deg % 180 === 0 ? 1.5 : tick,
            height: deg % 180 === 0 ? tick : 1.5,
            left: '50%',
            top: '50%',
            transform:
              deg === 0
                ? `translate(-50%, calc(-50% - ${size / 2 + gap}px))`
                : deg === 180
                ? `translate(-50%, calc(-50% + ${size / 2 + gap}px))`
                : deg === 90
                ? `translate(calc(-50% + ${size / 2 + gap}px), -50%)`
                : `translate(calc(-50% - ${size / 2 + gap}px), -50%)`,
          }}
        />
      ))}
    </div>
  )
}
