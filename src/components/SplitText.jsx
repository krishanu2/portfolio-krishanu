import { motion, useReducedMotion } from 'framer-motion'

function Letter({ char, delay, inView }) {
  const shared = {
    initial: { opacity: 0, y: 72, rotateX: -18 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
    style: { display: 'inline-block', transformOrigin: 'bottom' },
    children: char === ' ' ? ' ' : char,
  }
  return inView ? (
    <motion.span {...shared} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: '-10% 0px' }} />
  ) : (
    <motion.span {...shared} animate={{ opacity: 1, y: 0, rotateX: 0 }} />
  )
}

// trigger="mount" fires on load (Hero's name reveal); trigger="inView" fires
// on scroll-into-view, for section headings used further down the page.
export default function SplitText({ text, trigger = 'inView', startDelay = 0, stagger = 0.038, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) return <span className={className}>{text}</span>

  return (
    <span className={className}>
      {text.split('').map((c, i) => (
        <Letter key={i} char={c} delay={startDelay + i * stagger} inView={trigger === 'inView'} />
      ))}
    </span>
  )
}
