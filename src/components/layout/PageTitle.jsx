const PageTitle = ({ title, subtitle }) => (
  <div className="mb-6 flex flex-col gap-2">
    <p className="text-sm uppercase tracking-[0.3em] text-secondary-text">Overview</p>
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-semibold text-primary-text">{title}</h1>
        <p className="mt-1 text-sm text-secondary-text">{subtitle}</p>
      </div>
    </div>
  </div>
)

export default PageTitle
