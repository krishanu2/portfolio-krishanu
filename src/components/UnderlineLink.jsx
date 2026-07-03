export default function UnderlineLink({ href, children, external, className = '', ...rest }) {
  const isExternal = external ?? href?.startsWith('http')
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      data-cursor-hover
      className={`group relative inline-flex items-center gap-1.5 ${className}`}
      style={{ color: 'var(--accent-gold)' }}
      {...rest}
    >
      <span className="relative pb-0.5">
        {children}
        {/* resting hairline — retracts toward the right on hover */}
        <span
          aria-hidden
          className="absolute left-0 bottom-0 h-px w-full origin-right scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-x-0"
          style={{ background: 'currentColor', opacity: 0.55 }}
        />
        {/* wipe-in line — grows from the left on hover, replacing the hairline */}
        <span
          aria-hidden
          className="absolute left-0 bottom-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-x-100"
          style={{ background: 'currentColor' }}
        />
      </span>
    </a>
  )
}
