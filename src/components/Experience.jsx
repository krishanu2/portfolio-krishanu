import { motion } from 'framer-motion'
import Panel from './Panel'
import MiniScene from './MiniScene'
import WashingMachine from '../scene/mini/WashingMachine'
import CabsRoad from '../scene/mini/CabsRoad'
import StadiumCrowd from '../scene/mini/StadiumCrowd'
import OrbitingNodes from '../scene/mini/OrbitingNodes'
import RisingBars from '../scene/mini/RisingBars'

// Timeline: Jul 2023 → Jun 2026 (36 months)
const G_START = new Date('2023-07-01')
const G_END = new Date('2026-06-30')
const G_TOTAL = G_END - G_START

function pct(ym) {
  const d = new Date(ym + '-01')
  return Math.max(0, Math.min(100, ((d - G_START) / G_TOTAL) * 100)).toFixed(2)
}

const GANTT = [
  { label: 'Metvy',         start: '2023-07', end: '2023-09', color: '#f3c64a' },
  { label: 'Alumni Affairs',start: '2024-09', end: '2026-06', color: '#7de8c8' },
  { label: 'Mushloop',      start: '2025-06', end: '2025-08', color: '#a78bfa' },
  { label: 'Movzzy',        start: '2025-08', end: '2026-03', color: '#c9a227' },
  { label: 'Dhobi G',       start: '2025-11', end: '2026-06', color: '#4a9eff' },
]

const YEAR_MARKS = [
  { label: "'23", pct: 0 },
  { label: "'24", pct: 16.7 },
  { label: "'25", pct: 50.0 },
  { label: "'26", pct: 83.3 },
]

const EXPERIENCES = [
  {
    company: 'CinKod Technologies',
    brand: 'Dhobi G',
    role: 'Marketing & Partnerships',
    period: 'Nov 2025 – Present',
    accent: '#4a9eff',
    status: 'Active',
    bullets: [
      'B2B outreach across 100+ colleges for a tech-enabled laundry platform',
      'Negotiated and closed the first institutional partnership from zero',
      'Managing the college distribution pipeline — 2 LOIs signed, more incoming',
    ],
    metric: { value: '100+', label: 'institutions in pipeline' },
    Scene: WashingMachine,
    cam: [0, 0, 5],
  },
  {
    company: 'Movzzy',
    brand: null,
    role: 'Product Manager',
    period: 'Aug 2025 – Mar 2026',
    accent: '#c9a227',
    status: 'Completed',
    bullets: [
      'First PM hire at a 15-person multimodal transport startup',
      'Owned the full product roadmap — discovery, prioritization, sprint planning',
      'Defined cross-functional process from scratch across design, eng, and ops',
    ],
    metric: { value: '15-person', label: 'team · full ownership' },
    Scene: CabsRoad,
    cam: [0, 0.5, 4.5],
  },
  {
    company: 'Alumni Affairs, SRM',
    brand: null,
    role: 'Secretary',
    period: 'Sep 2024 – Jun 2026',
    accent: '#7de8c8',
    status: 'Active',
    bullets: [
      'Leading a 500+ member team across university alumni engagement',
      'Executed 50+ events including a 2,000+ participant annual fest',
      'Built the operational playbook, onboarding, and comms structure from scratch',
    ],
    metric: { value: '2,000+', label: 'participants at annual fest' },
    Scene: StadiumCrowd,
    cam: [0, 0.5, 5],
  },
  {
    company: 'Mushloop',
    brand: null,
    role: "Founder's Office Intern",
    period: 'Jun – Aug 2025',
    accent: '#a78bfa',
    status: 'Completed',
    bullets: [
      "Worked directly under the founder on 5+ strategic cross-functional projects",
      'Contributed across product, growth, and operations in an early-stage setup',
      'Delivered market expansion research that shaped the company direction',
    ],
    metric: { value: '5+', label: 'founder-led projects' },
    Scene: OrbitingNodes,
    cam: [0, 0, 4.8],
  },
  {
    company: 'Metvy',
    brand: null,
    role: 'Business Development Intern',
    period: 'Jul – Sep 2023',
    accent: '#f3c64a',
    status: 'Completed',
    bullets: [
      'Drove +15% improvement in conversion rates through outreach optimization',
      'Improved reporting efficiency by +20% with process automation',
      'Built an early-stage BD playbook adopted across the team',
    ],
    metric: { value: '+15%', label: 'conversion lift' },
    Scene: RisingBars,
    cam: [0, 0.3, 5.5],
  },
]

const cardVariant = {
  hidden: { opacity: 0, x: 36 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Experience() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-28 md:py-40">
      {/* Chapter marker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span className="h-px w-12" style={{ background: 'var(--accent-gold)' }} />
        <span className="text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--accent-gold)' }}>
          02 — Flight Log
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          Experience
        </h2>
        <p className="mt-3 max-w-xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          Three years. Four companies. Built in parallel with a CS degree, a cricket season, and a
          personal discipline reset.
        </p>
      </motion.div>

      {/* Gantt chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-12 mb-16"
      >
        <Panel className="p-5 md:p-7 overflow-hidden">
          <p className="text-xs uppercase tracking-[0.2em] mb-5" style={{ color: 'var(--text-muted)' }}>
            Timeline overview
          </p>

          {/* Year ruler */}
          <div className="relative h-5 mb-3">
            {YEAR_MARKS.map((ym) => (
              <span
                key={ym.label}
                className="absolute text-[10px] uppercase tracking-wide"
                style={{ left: `${ym.pct}%`, transform: 'translateX(-50%)', color: 'var(--text-muted)' }}
              >
                {ym.label}
              </span>
            ))}
          </div>

          {/* Bars */}
          <div className="relative space-y-2.5">
            {/* Ruler grid lines */}
            {YEAR_MARKS.map((ym) => (
              <div
                key={ym.label}
                className="absolute top-0 bottom-0 w-px"
                style={{ left: `${ym.pct}%`, background: 'var(--border-subtle)', opacity: 0.5 }}
              />
            ))}

            {GANTT.map((g, i) => {
              const left = parseFloat(pct(g.start))
              const right = 100 - parseFloat(pct(g.end))
              return (
                <div key={g.label} className="relative h-6 flex items-center">
                  <div
                    className="absolute h-full rounded-sm flex items-center px-2"
                    style={{
                      left: `${left}%`,
                      right: `${right}%`,
                      background: `${g.color}22`,
                      borderLeft: `2px solid ${g.color}`,
                    }}
                  >
                    <span className="text-[10px] whitespace-nowrap font-medium truncate" style={{ color: g.color }}>
                      {g.label}
                    </span>
                  </div>
                </div>
              )
            })}

            {/* "Now" marker */}
            <div
              className="absolute top-0 bottom-0"
              style={{ left: '97%', width: 1.5, background: 'var(--accent-gold)', opacity: 0.8 }}
            />
            <span
              className="absolute -top-5 text-[9px] uppercase tracking-wide"
              style={{ left: '97%', transform: 'translateX(-50%)', color: 'var(--accent-gold)' }}
            >
              Now
            </span>
          </div>
        </Panel>
      </motion.div>

      {/* Experience cards */}
      <div className="relative">
        {/* Vertical timeline line */}
        <div
          className="absolute left-[10px] top-3 bottom-3 w-px hidden md:block"
          style={{ background: 'linear-gradient(to bottom, var(--accent-gold), transparent)' }}
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.company}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-8% 0px' }}
              className="md:pl-10 relative"
            >
              {/* Timeline node */}
              <div
                className="absolute left-0 top-5 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center"
                style={{ borderColor: exp.accent, background: 'var(--bg-primary)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: exp.accent }} />
              </div>

              <Panel className="p-0 overflow-hidden">
                {/* Card header */}
                <div
                  className="flex items-start justify-between gap-4 px-6 pt-6 pb-4"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3
                        className="font-display uppercase text-2xl md:text-3xl leading-none"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {exp.company}
                      </h3>
                      {exp.brand && (
                        <span
                          className="text-xs px-2 py-0.5 rounded border"
                          style={{ color: exp.accent, borderColor: exp.accent }}
                        >
                          {exp.brand}
                        </span>
                      )}
                      <span
                        className="text-xs px-2 py-0.5 rounded-full border"
                        style={{
                          color: exp.status === 'Active' ? 'var(--accent-gold)' : 'var(--text-muted)',
                          borderColor: exp.status === 'Active' ? 'var(--accent-gold)' : 'var(--border-subtle)',
                        }}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm md:text-base" style={{ color: exp.accent }}>
                      {exp.role}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      {exp.period}
                    </p>
                  </div>

                  {/* Mini-scene */}
                  <MiniScene
                    cameraPos={exp.cam}
                    className="shrink-0 rounded-lg overflow-hidden hidden sm:block"
                    style={{ width: 168, height: 130 }}
                  >
                    <exp.Scene />
                  </MiniScene>
                </div>

                {/* Bullets + metric */}
                <div className="px-6 py-5 flex flex-col md:flex-row gap-6 md:gap-10 items-start">
                  <ul className="flex-1 space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm md:text-base" style={{ color: 'var(--text-primary)' }}>
                        <span
                          className="mt-[6px] shrink-0 w-1.5 h-1.5 rounded-full"
                          style={{ background: exp.accent }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  {/* Key metric */}
                  <div
                    className="shrink-0 rounded-xl px-5 py-4 text-center min-w-[120px]"
                    style={{ background: `${exp.accent}12`, border: `1px solid ${exp.accent}40` }}
                  >
                    <p className="font-display text-3xl leading-none" style={{ color: exp.accent }}>
                      {exp.metric.value}
                    </p>
                    <p className="mt-1.5 text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      {exp.metric.label}
                    </p>
                  </div>
                </div>
              </Panel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
