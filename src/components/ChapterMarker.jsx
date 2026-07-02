import { motion } from 'framer-motion'

export default function ChapterMarker({ index, title, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex items-center gap-3 mb-4 ${className}`}
    >
      <span className="h-px w-12" style={{ background: 'var(--accent-gold)' }} />
      <span className="text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--accent-gold)' }}>
        {index} — {title}
      </span>
    </motion.div>
  )
}
