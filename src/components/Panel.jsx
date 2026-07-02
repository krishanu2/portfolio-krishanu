export default function Panel({ children, className = '' }) {
  return (
    <div
      className={`backdrop-blur-md rounded-2xl border ${className}`}
      style={{
        background: 'color-mix(in srgb, var(--bg-primary) 72%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {children}
    </div>
  )
}
