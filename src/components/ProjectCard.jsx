import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Panel from './Panel'
import UnderlineLink from './UnderlineLink'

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

// The card UI on its own, with no scroll-reveal wrapper — ProductLab's
// vertical grid wraps this in FadeUp for its own reveal; ProductRail's
// horizontal pin doesn't, since the slide-into-view during the pin already
// reads as the reveal (a whileInView FadeUp would fire for every card at
// once the moment the pinned section enters view).
export default function ProjectCardInner({ p }) {
  const [expanded, setExpanded] = useState(false)

  return (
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
            <h3 className="type-h3 uppercase" style={{ color: 'var(--text-primary)' }}>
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
                <UnderlineLink href={p.link} className="mt-2 text-xs">
                  View on GitHub →
                </UnderlineLink>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Panel>
    </motion.div>
  )
}
