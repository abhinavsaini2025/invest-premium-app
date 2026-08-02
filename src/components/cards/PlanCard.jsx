const PlanCard = ({ title, features = [], amount, link }) => (
  <article className="rounded-[28px] border border-card-border bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-secondary-text">{title}</p>
        <p className="mt-2 text-3xl font-semibold text-primary-text">{amount}</p>
      </div>
      <p className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary-text">Plan</p>
    </div>
    <ul className="mt-5 space-y-2 text-sm text-secondary-text">
      {features.map((feature, index) => (
        <li key={index}>• {feature}</li>
      ))}
    </ul>
    <div className="mt-6">
      {link}
    </div>
  </article>
)

export default PlanCard
