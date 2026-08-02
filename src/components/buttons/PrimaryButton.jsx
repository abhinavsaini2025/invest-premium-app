const PrimaryButton = ({ children, className = '', type = 'button', ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-3xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/95 ${className}`}
    type={type}
    {...props}
  >
    {children}
  </button>
)

export default PrimaryButton
