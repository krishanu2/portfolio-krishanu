import { motion } from 'framer-motion'

const TOTAL_DAYS = 90
const CURRENT_DAY = 42
const SPACING = 26
const AMPLITUDE = 46
const TRACK_WIDTH = (TOTAL_DAYS - 1) * SPACING + 24
const TRACK_HEIGHT = 150

function yForIndex(i) {
  return AMPLITUDE - AMPLITUDE * Math.sin((Math.PI * i) / (TOTAL_DAYS - 1)) * 1.4 + 22
}

function buildPath() {
  return Array.from({ length: TOTAL_DAYS }, (_, i) => {
    const x = 12 + i * SPACING
    const y = yForIndex(i)
    return i === 0 ? `M${x},${y}` : `L${x},${y}`
  }).join(' ')
}

const MILESTONES = [
  { day: 1,  label: 'Day 1 · The Reset' },
  { day: 30, label: 'Day 30 · Streak locked' },
  { day: 42, label: `Day ${CURRENT_DAY} · Now` },
  { day: 90, label: 'Day 90 · Target' },
]

export default function Journey() {
  const days = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1)
  const trailPath = buildPath()
  const donePath = Array.from({ length: CURRENT_DAY }, (_, i) => {
    const x = 12 + i * SPACING
    const y = yForIndex(i)
    return i === 0 ? `M${x},${y}` : `L${x},${y}`
  }).join(' ')

  return (
    <section className="max-w-[1100px] mx-auto px-6 py-28 md:py-36 overflow-hidden">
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
          04 — The Reset
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          Day {CURRENT_DAY} of {TOTAL_DAYS}
        </h2>
        <p className="mt-3 max-w-2xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          A 90-day discipline reset — built in parallel with Movzzy, Dhobi G, and finishing a CS
          degree. Gym every day. Ship something every week. Learn product by doing it.
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-8 flex items-center gap-8 flex-wrap"
      >
        {[
          { v: `${CURRENT_DAY}`, l: 'Days completed' },
          { v: `${Math.round((CURRENT_DAY / TOTAL_DAYS) * 100)}%`, l: 'Progress' },
          { v: `${TOTAL_DAYS - CURRENT_DAY}`, l: 'Days remaining' },
        ].map(({ v, l }) => (
          <div key={l}>
            <p className="font-display text-3xl leading-none" style={{ color: 'var(--accent-gold)' }}>
              {v}
            </p>
            <p className="text-xs uppercase tracking-wide mt-1" style={{ color: 'var(--text-muted)' }}>
              {l}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Track */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="mt-12 overflow-x-auto pb-4"
      >
        <div className="relative" style={{ width: TRACK_WIDTH, height: TRACK_HEIGHT }}>
          <svg
            className="absolute inset-0"
            width={TRACK_WIDTH}
            height={TRACK_HEIGHT}
            aria-hidden="true"
          >
            {/* Full ghost path */}
            <path d={trailPath} fill="none" stroke="var(--border-subtle)" strokeWidth="1.5" />
            {/* Completed path */}
            <path d={donePath} fill="none" stroke="var(--accent-gold)" strokeWidth="2.5" opacity="0.65" />
          </svg>

          {days.map((day, i) => {
            const isPast = day < CURRENT_DAY
            const isToday = day === CURRENT_DAY
            const x = 12 + i * SPACING
            const y = yForIndex(i)

            return (
              <div
                key={day}
                className="absolute group"
                style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
              >
                <button
                  type="button"
                  aria-label={`Day ${day}`}
                  title={`Day ${day}`}
                  className="relative flex items-center justify-center p-3"
                >
                  <span
                    className="block w-2.5 h-2.5 rounded-full transition-transform duration-150 group-hover:scale-125"
                    style={{
                      background: isPast || isToday ? 'var(--accent-gold)' : 'transparent',
                      border: isPast || isToday ? 'none' : '1px solid var(--border-subtle)',
                      opacity: isPast ? 0.9 : isToday ? 1 : 0.4,
                    }}
                  />
                  {isToday && (
                    <motion.span
                      className="absolute inset-3 rounded-full"
                      style={{ border: '2px solid var(--accent-gold)' }}
                      animate={{ scale: [1, 2], opacity: [0.7, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                </button>

                {/* Milestone labels */}
                {MILESTONES.find((m) => m.day === day) && (
                  <span
                    className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-wide"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {MILESTONES.find((m) => m.day === day)?.label}
                  </span>
                )}

                {isPast && (
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                    style={{
                      background: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    Day {day}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
