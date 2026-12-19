export default function Section({ id, alt = false, children }) {
  return (
    <section id={id} className={`relative scroll-mt-20 py-24 ${alt ? 'bg-slate-50/70 dark:bg-white/[0.02]' : ''}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  )
}