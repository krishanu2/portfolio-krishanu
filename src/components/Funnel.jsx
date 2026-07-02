import { motion } from 'framer-motion'
import CountUp from './CountUp'

const STAGES = [
  {
    stat: { to: 100, suffix: '+' },
    label: 'Institutions mapped',
    micro: 'Started with a spreadsheet, a pitch deck, and a database of Indian colleges',
    pct: [100, 78],
  },
  {
    stat: { to: 30, suffix: '+' },
    label: 'Qualified leads engaged',
    micro: 'Shortlisted by size, laundry footprint, and proximity to student density',
    pct: [78, 54],
  },
  {
    stat: { to: 8, suffix: '' },
    label: 'Decision-maker meetings',
    micro: 'Wardens, procurement heads, hostel managers — the actual buyers',
    pct: [54, 32],
  },
  {
    stat: { to: 2, suffix: '' },
    label: 'LOIs signed',
    micro: 'Letters of intent. The real signal that a deal might close',
    pct: [32, 16],
  },
  {
    stat: { to: 1, suffix: '' },
    label: 'Partnership closed',
    micro: 'One active, operational partnership. The first always takes longest',
    pct: [16, 6],
  },
]

function bandClipPath(topW, bottomW) {
  const t = topW / 2
  const b = bottomW / 2
  return `polygon(${50 - t}% 0%, ${50 + t}% 0%, ${50 + b}% 100%, ${50 - b}% 100%)`
}

export default function Funnel() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-28 md:py-36">
      {/* Chapter marker */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span className="h-px w-12" style={{ background: 'var(--accent-gold)' }} />
        <span className="text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--accent-gold)' }}>
          03 — The Pitch
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          The Funnel
        </h2>
        <p className="mt-2 text-sm" style={{ color: 'var(--accent-gold)' }}>
          Dhobi G · Nov 2025 – Present
        </p>
        <p className="mt-2 max-w-xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          B2B sales for a tech-enabled laundry platform. Most deals aren't lost to competitors —
          they're lost to disorganization.
        </p>
      </motion.div>

      <div className="mt-14 max-w-[680px] mx-auto">
        {STAGES.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative flex flex-col items-center justify-center text-center py-6 md:py-7 px-8"
              style={{
                clipPath: bandClipPath(s.pct[0], s.pct[1]),
                background:
                  i % 2 === 0
                    ? 'color-mix(in srgb, var(--accent-gold) 13%, transparent)'
                    : 'color-mix(in srgb, var(--accent-gold) 8%, transparent)',
                borderTop: i === 0 ? '1px solid var(--accent-gold)' : 'none',
              }}
            >
              <div className="font-display text-[38px] md:text-[52px] leading-none" style={{ color: 'var(--accent-gold)' }}>
                <CountUp to={s.stat.to} suffix={s.stat.suffix} duration={1.6} />
              </div>
              <p className="mt-1.5 text-sm md:text-base uppercase tracking-wide font-medium" style={{ color: 'var(--text-primary)' }}>
                {s.label}
              </p>
              <p className="mt-1 text-xs max-w-[280px] leading-relaxed hidden md:block" style={{ color: 'var(--text-muted)' }}>
                {s.micro}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-14 text-center text-base md:text-lg italic"
        style={{ color: 'var(--text-muted)' }}
      >
        Most deals aren't lost to competitors — they're lost to disorganization.
      </motion.p>
    </section>
  )
}
