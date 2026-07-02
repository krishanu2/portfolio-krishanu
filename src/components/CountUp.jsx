import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion, animate } from 'framer-motion'

export default function CountUp({ to, suffix = '', duration = 1.5, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })
  const prefersReducedMotion = useReducedMotion()
  const [value, setValue] = useState(prefersReducedMotion ? to : 0)

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [isInView, to, duration, prefersReducedMotion])

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  )
}
