const SecondaryButton = ({ children, className = '', type = 'button', ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-3xl border border-card-border bg-secondary-button px-5 py-3 text-sm font-semibold text-primary-text transition hover:bg-slate-100 ${className}`}
    type={type}
    {...props}
  >
    {children}
  </button>
)

export default SecondaryButton
