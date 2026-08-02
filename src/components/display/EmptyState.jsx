const EmptyState = ({ title, message }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-10 text-center">
    <p className="text-lg font-semibold text-primary-text">{title}</p>
    <p className="mt-3 text-sm text-secondary-text">{message}</p>
  </div>
)

export default EmptyState
