import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeUp from './FadeUp'
import Panel from './Panel'

const PROJECTS = [
  {
    name: 'Delivery Delay Predictor',
    tag: 'ML · Operations',
    problem: 'Businesses lose trust when deliveries arrive late without warning.',
    solution: 'ML-powered prediction dashboard built with Streamlit — gives logistics teams 48hr advance notice on likely delays.',
    tech: 'Python · Scikit-learn · Streamlit · Pandas',
    status: 'Improving',
    detail: 'Trained on 10,000+ shipment records. Currently improving accuracy from 78% → 85% by adding weather API features.',
    link: 'https://github.com/krishanu2/delivery-delay-predictor',
  },
  {
    name: 'Thermal Life Detector',
    tag: 'CV · Safety',
    problem: 'Finding survivors during disasters is slow and puts rescuers at risk.',
    solution: 'YOLOv8-based thermal imaging detection with a desktop GUI — identifies heat signatures in real-time video feeds.',
    tech: 'Python · YOLOv8 · OpenCV · Tkinter',
    status: 'Completed',
    detail: 'Achieved 91% detection accuracy on FLIR thermal dataset. Designed for field use — runs offline on a laptop.',
    link: 'https://github.com/krishanu2/thermal-life-detector',
  },
  {
    name: 'SLA Tracker',
    tag: 'Automation · Ops',
    problem: 'Manual SLA tracking wastes hours of operational time each week.',
    solution: 'Automated monitoring system with PDF reports and email alerts when SLAs breach thresholds.',
    tech: 'Python · Tkinter · SMTP · ReportLab',
    status: 'Completed',
    detail: 'Reduced weekly SLA reporting time from ~3 hours to ~8 minutes across a 12-person ops team.',
    link: 'https://github.com/krishanu2/SLA-Tracker',
  },
  {
    name: 'Product Sentiment Suite',
    tag: 'NLP · Analytics',
    problem: "Product teams don't know what users actually feel about features until it's too late.",
    solution: 'NLP pipeline that scrapes reviews, classifies sentiment by feature, and surfaces actionable signals in a visual dashboard.',
    tech: 'Python · spaCy · VADER · D3.js · FastAPI',
    status: 'In Progress',
    detail: 'Processing 500+ reviews/day from App Store + Play Store. Feature-level breakdown with trend detection.',
    link: 'https://github.com/krishanu2',
  },
  {
    name: 'AI Planning Platform',
    tag: 'AI · Productivity',
    problem: 'Generic life-planning advice ignores real constraints — budget, time, energy.',
    solution: "Adaptive, constraint-first planning tool powered by Claude — starts from what you can't do, not what you want to do.",
    tech: 'Claude API · Web Search · React · Node.js',
    status: 'In Progress',
    detail: 'Constraint-first approach inspired by TOC (Theory of Constraints). Early testers report 2-3× more actionable outputs vs. ChatGPT.',
    link: 'https://github.com/krishanu2',
  },
]

const STATUS_COLOR = {
  Completed: 'var(--accent-gold)',
  Improving: '#7de8c8',
  'In Progress': '#a78bfa',
}

function Bracket({ position }) {
  const base = 'absolute w-5 h-5 transition-all duration-300'
  const styles = {
    'top-left': 'top-2 left-2 border-t-2 border-l-2 group-hover:top-0 group-hover:left-0',
    'top-right': 'top-2 right-2 border-t-2 border-r-2 group-hover:top-0 group-hover:right-0',
    'bottom-left': 'bottom-2 left-2 border-b-2 border-l-2 group-hover:bottom-0 group-hover:left-0',
    'bottom-right': 'bottom-2 right-2 border-b-2 border-r-2 group-hover:bottom-0 group-hover:right-0',
  }
  return <span className={`${base} ${styles[position]}`} style={{ borderColor: 'var(--accent-gold)' }} />
}

function ProjectCard({ p, i }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <FadeUp delay={i * 0.1}>
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className="group relative block h-full"
      >
        <Bracket position="top-left" />
        <Bracket position="top-right" />
        <Bracket position="bottom-left" />
        <Bracket position="bottom-right" />

        <Panel className="h-full p-6 flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display uppercase text-xl md:text-2xl" style={{ color: 'var(--text-primary)' }}>
                {p.name}
              </h3>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.tag}</span>
            </div>
            <span
              className="shrink-0 text-[10px] px-2 py-1 rounded-full border mt-1"
              style={{ color: STATUS_COLOR[p.status], borderColor: 'color-mix(in srgb, currentColor 40%, transparent)' }}
            >
              {p.status}
            </span>
          </div>

          <dl className="mt-4 space-y-2.5 text-sm flex-1">
            <div>
              <dt className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Problem</dt>
              <dd style={{ color: 'var(--text-primary)' }}>{p.problem}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Solution</dt>
              <dd style={{ color: 'var(--text-primary)' }}>{p.solution}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Stack</dt>
              <dd style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{p.tech}</dd>
            </div>
          </dl>

          {/* Expand toggle */}
          <div className="mt-4 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="text-xs uppercase tracking-wide flex items-center gap-1.5"
              style={{ color: 'var(--accent-gold)' }}
              data-cursor-hover
            >
              <motion.span animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
                ▶
              </motion.span>
              {expanded ? 'Less detail' : 'More detail'}
            </button>
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {p.detail}
                  </p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs"
                    style={{ color: 'var(--accent-gold)' }}
                    data-cursor-hover
                  >
                    View on GitHub →
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Panel>
      </motion.div>
    </FadeUp>
  )
}

export default function ProductLab() {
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
          05 — Product Lab
        </span>
      </motion.div>

      <FadeUp>
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          What I Build
        </h2>
        <p className="mt-3 max-w-xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          Side projects that started as "let me try this" and ended up being the clearest proof I have
          of what I can do. Click any card for depth.
        </p>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.name} p={p} i={i} />
        ))}
      </div>
    </section>
  )
}
