import { motion } from 'framer-motion'
import FadeUp from './FadeUp'
import Panel from './Panel'

const CERTIFICATIONS = [
  { name: 'IBM Product Management Professional Certificate', issuer: 'IBM / Coursera', year: '2024' },
  { name: 'IBM Project Management Professional Certificate', issuer: 'IBM / Coursera', year: '2024' },
  { name: 'Google UX Design Certificate', issuer: 'Google / Coursera', year: '2024' },
  { name: 'Power BI Masterclass', issuer: 'Udemy', year: '2023' },
  { name: 'Business Analyst & Project Management', issuer: 'Udemy', year: '2023' },
]

const SKILL_GROUPS = [
  {
    label: 'Product',
    accent: 'var(--accent-gold)',
    tags: ['PRD Writing', 'Roadmapping', 'User Research', 'Feature Prioritization', 'A/B Testing', 'Sprint Planning', 'Success Metrics', 'Competitor Analysis'],
  },
  {
    label: 'Technical',
    accent: '#4a9eff',
    tags: ['Python', 'SQL', 'Power BI', 'Streamlit', 'React', 'Machine Learning', 'NLP', 'OpenCV', 'REST APIs', 'Git'],
  },
  {
    label: 'Soft',
    accent: '#7de8c8',
    tags: ['B2B Sales', 'Stakeholder Mgmt', 'Cross-functional', 'Negotiation', 'Documentation', 'OKRs'],
  },
]

function Tag({ label, accent }) {
  return (
    <motion.span
      whileHover={{ scale: 1.06, y: -2 }}
      transition={{ duration: 0.15 }}
      className="inline-block px-2.5 py-1 rounded text-xs cursor-default"
      style={{
        background: `${accent}14`,
        border: `1px solid ${accent}35`,
        color: accent,
      }}
      data-cursor-hover
    >
      {label}
    </motion.span>
  )
}

export default function KnowledgeBase() {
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
          06 — Knowledge Base
        </span>
      </motion.div>

      <FadeUp>
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          What I Know
        </h2>
        <p className="mt-3 max-w-xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          Certifications I've actually read cover to cover. Skills I've used on real problems, not just
          listed on a resume.
        </p>
      </FadeUp>

      <div className="mt-10 space-y-6">
        {/* Certifications */}
        <FadeUp delay={0.1}>
          <Panel className="p-6 md:p-8">
            <h3 className="font-display uppercase text-xl mb-5" style={{ color: 'var(--accent-gold)' }}>
              Certifications
            </h3>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert, i) => (
                <motion.li
                  key={cert.name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent-gold)' }} />
                    <div>
                      <p className="text-sm md:text-base" style={{ color: 'var(--text-primary)' }}>{cert.name}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs" style={{ color: 'var(--text-muted)' }}>{cert.year}</span>
                </motion.li>
              ))}
            </ul>
          </Panel>
        </FadeUp>

        {/* Skills */}
        <FadeUp delay={0.2}>
          <Panel className="p-6 md:p-8">
            <h3 className="font-display uppercase text-xl mb-6" style={{ color: 'var(--accent-gold)' }}>
              Skills
            </h3>
            <div className="space-y-6">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: group.accent }}>
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map((tag) => (
                      <Tag key={tag} label={tag} accent={group.accent} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </FadeUp>
      </div>

      <FadeUp delay={0.35}>
        <p className="mt-12 text-base md:text-lg italic text-center" style={{ color: 'var(--text-muted)' }}>
          "Being a PM isn't writing user stories. It's understanding people well enough to know
          which stories matter."
        </p>
      </FadeUp>
    </section>
  )
}
