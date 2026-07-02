import { motion } from 'framer-motion'
import Panel from './Panel'

const BLOCKS = [
  {
    tag: 'Background',
    icon: '◎',
    lines: [
      'Computer Science student at SRM Institute of Technology, Chennai.',
      'Started in Business Development at Metvy in 2023 and never really stopped building.',
      'Everything since has been about closing the gap between knowing a framework and using it on something real.',
    ],
    accent: 'var(--accent-gold)',
  },
  {
    tag: 'Currently',
    icon: '◈',
    lines: [
      'Product Manager at Movzzy — first PM hire, 15-person multimodal transport startup.',
      'Marketing & Partnerships at Dhobi G (CinKod Technologies) — building the college network.',
      'Secretary, Alumni Affairs SRM — leading 500+ people across 50+ events.',
    ],
    accent: '#4a9eff',
  },
  {
    tag: 'Off the clock',
    icon: '◇',
    lines: [
      'State-level cricket player. Competing seriously enough to know how teams win and lose before the scoreboard updates.',
      'Running a 90-day discipline reset — gym, focus, and deliberate practice. Documented daily.',
      'Reading: Inspired, Continuous Discovery Habits, Zero to One.',
    ],
    accent: '#7de8c8',
  },
]

const blockVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function About() {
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
          01 — Origin
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          Who I Am
        </h2>
        <p className="mt-3 max-w-2xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          I learn by building. Every framework I pick up gets tested on something real before I call it
          learned. This site, like my GitHub, is a running log of that transition — not a finished
          destination.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOCKS.map((block, i) => (
          <motion.div
            key={block.tag}
            custom={i}
            variants={blockVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-8% 0px' }}
          >
            <Panel className="h-full p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl" style={{ color: block.accent }}>{block.icon}</span>
                <span
                  className="text-xs uppercase tracking-[0.2em] font-medium"
                  style={{ color: block.accent }}
                >
                  {block.tag}
                </span>
              </div>
              <ul className="space-y-3">
                {block.lines.map((line, j) => (
                  <li
                    key={j}
                    className="text-sm leading-relaxed flex items-start gap-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span
                      className="mt-[7px] shrink-0 w-1 h-1 rounded-full"
                      style={{ background: block.accent, opacity: 0.7 }}
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </Panel>
          </motion.div>
        ))}
      </div>

      {/* Quote */}
      <motion.blockquote
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12 pl-5 border-l-2 max-w-xl"
        style={{ borderColor: 'var(--accent-gold)' }}
      >
        <p className="text-base md:text-lg italic" style={{ color: 'var(--text-muted)' }}>
          "I'm not transitioning into product management. I'm transitioning into doing it well enough that people
          stop calling it a transition."
        </p>
      </motion.blockquote>
    </section>
  )
}
