import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { scrollState } from '../utils/scrollProgress'

const TYPEWRITER = 'Product Management · Startups · Building in public'
const LINE1 = 'KRISHANU'
const LINE2 = 'MAHAPATRA'

function Letter({ char, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 72, rotateX: -18 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'inline-block', transformOrigin: 'bottom' }}
    >
      {char}
    </motion.span>
  )
}

function SplitLine({ text, startDelay }) {
  return (
    <span>
      {text.split('').map((c, i) => (
        <Letter key={i} char={c} delay={startDelay + i * 0.038} />
      ))}
    </span>
  )
}

export default function Hero() {
  const altRef = useRef(null)
  const [typed, setTyped] = useState('')

  // Live altitude HUD
  useEffect(() => {
    let raf
    const tick = () => {
      if (altRef.current) {
        const ft = Math.round((1 - scrollState.value) * 9400)
        altRef.current.textContent = ft.toLocaleString() + 'ft'
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Typewriter
  useEffect(() => {
    let i = 0
    const delay = setTimeout(() => {
      const id = setInterval(() => {
        if (i < TYPEWRITER.length) setTyped(TYPEWRITER.slice(0, ++i))
        else clearInterval(id)
      }, 26)
      return () => clearInterval(id)
    }, 1400)
    return () => clearTimeout(delay)
  }, [])

  return (
    <section className="relative min-h-[100vh] flex flex-col overflow-hidden">
      {/* HUD top bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 text-[10px] md:text-xs uppercase tracking-[0.22em]"
        style={{ color: 'var(--accent-gold)', borderBottom: '1px solid color-mix(in srgb, var(--accent-gold) 18%, transparent)' }}
      >
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent-gold)' }} />
            ALT: <span ref={altRef}>9,400ft</span>
          </span>
          <span className="hidden sm:inline">HDG: NNW</span>
          <span className="hidden md:inline">STATUS: DESCENDING</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden md:inline">SPEED: 340kts</span>
          <span className="hidden sm:inline">DIST: 112nm</span>
          <span>ETA: Dawn</span>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-20 flex-1 flex flex-col justify-end max-w-[1100px] w-full mx-auto px-6 pb-20 pt-28">
        <div>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-12" style={{ background: 'var(--accent-gold)' }} />
            <span className="text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--accent-gold)' }}>
              Night Flight · Chennai
            </span>
          </motion.div>

          {/* Name split-text */}
          <h1
            className="font-display uppercase leading-[0.9] text-[52px] sm:text-[72px] md:text-[92px] lg:text-[112px]"
            style={{ color: 'var(--text-primary)', perspective: '600px' }}
          >
            <SplitLine text={LINE1} startDelay={0.45} />
            <br />
            <SplitLine text={LINE2} startDelay={0.75} />
          </h1>

          {/* Tagline */}
          <div className="mt-8 flex flex-col md:flex-row md:items-start gap-6 md:gap-16">
            <div className="max-w-md border-l-2 pl-5" style={{ borderColor: 'var(--accent-gold)' }}>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="font-display uppercase text-xl md:text-2xl"
                style={{ color: 'var(--accent-gold)' }}
              >
                Building into Product Management
              </motion.p>
              <p
                className="mt-2 text-sm md:text-base min-h-[1.4em]"
                style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
              >
                {typed}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.55, repeat: Infinity, repeatType: 'reverse' }}
                  style={{ color: 'var(--accent-gold)' }}
                >
                  |
                </motion.span>
              </p>
            </div>

            {/* Right HUD data block */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="hidden md:grid grid-cols-2 gap-x-10 gap-y-2 text-xs uppercase tracking-[0.18em]"
              style={{ color: 'var(--text-muted)' }}
            >
              {[
                ['Company', 'Dhobi G'],
                ['Role', 'Mktg & Partnerships'],
                ['Status', 'In Transition'],
                ['Target', 'Product Management'],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ color: 'var(--accent-gold)', fontSize: '9px' }}>{k}</div>
                  <div>{v}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-20 flex flex-col items-center pb-10 gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span className="text-[9px] uppercase tracking-[0.25em]" style={{ color: 'var(--text-muted)' }}>
          Scroll to descend
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="var(--accent-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
