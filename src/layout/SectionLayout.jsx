const SectionLayout = ({ title, description, children }) => {
  return (
    <section className="space-y-4 rounded-3xl border border-card-border bg-white p-6 shadow-card">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-secondary-text">{title}</p>
        <p className="text-lg font-semibold text-primary-text">{description}</p>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

export default SectionLayout
