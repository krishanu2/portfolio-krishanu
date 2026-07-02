import { motion } from 'framer-motion'
import FadeUp from './FadeUp'
import Panel from './Panel'

const LINKS = [
  { label: 'LinkedIn', value: 'linkedin.com/in/krishanu-mahapatra', href: 'https://www.linkedin.com/in/krishanu-mahapatra-11a927272/' },
  { label: 'Movzzy', value: 'movzzy.com', href: 'https://movzzy.com' },
  { label: 'Email', value: 'krishanumahapatra7777@gmail.com', href: 'mailto:krishanumahapatra7777@gmail.com' },
  { label: 'GitHub', value: 'github.com/krishanu2', href: 'https://github.com/krishanu2' },
  { label: 'Phone', value: '+91 90074 88910', href: 'tel:+919007488910' },
]

const MANIFESTO = [
  "I'm not waiting to be ready.",
  "I'm building until I am.",
  "Every role, every project, every rep — it's all the same flight.",
  "Altitude drops. Dawn comes. You land somewhere better than where you started.",
]

export default function Contact() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-28 md:py-40">
      {/* Chapter marker */}
      <FadeUp>
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-12" style={{ background: 'var(--accent-gold)' }} />
          <span className="text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--accent-gold)' }}>
            07 — Touchdown · Dawn
          </span>
        </div>
        <h2 className="font-display uppercase text-[40px] md:text-[56px]" style={{ color: 'var(--text-primary)' }}>
          Let's Talk
        </h2>
        <p className="mt-3 max-w-xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          Open to conversations about Product, AI, Startups, and Building. If you're building
          something interesting, I probably want to hear about it.
        </p>
      </FadeUp>

      <FadeUp delay={0.15}>
        <Panel className="mt-12 overflow-hidden">
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center justify-between gap-4 px-6 py-5"
              style={{ borderTop: i > 0 ? '1px dashed var(--border-subtle)' : 'none' }}
              whileHover={{ x: 6, backgroundColor: 'rgba(201,162,39,0.06)' }}
              data-cursor-hover
            >
              <span className="font-display uppercase text-lg md:text-xl" style={{ color: 'var(--text-primary)' }}>
                {link.label}
              </span>
              <span className="text-sm md:text-base text-right" style={{ color: 'var(--text-muted)' }}>
                {link.value}
              </span>
            </motion.a>
          ))}
        </Panel>
      </FadeUp>

      {/* Manifesto sequence */}
      <div className="mt-20 max-w-xl">
        {MANIFESTO.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.55, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="text-base md:text-xl font-display uppercase leading-snug mb-3"
            style={{
              color: i === 0 || i === 1 ? 'var(--text-primary)' : 'var(--text-muted)',
              opacity: 1 - i * 0.08,
            }}
          >
            {line}
          </motion.p>
        ))}
      </div>

      <FadeUp delay={0.5}>
        <p className="mt-10 text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--text-muted)' }}>
          Krishanu Mahapatra · Chennai, India · {new Date().getFullYear()}
        </p>
      </FadeUp>
    </section>
  )
}
