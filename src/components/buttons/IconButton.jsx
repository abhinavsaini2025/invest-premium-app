const IconButton = ({ icon: Icon, label, className = '', ...props }) => (
  <button className={`inline-flex items-center justify-center rounded-2xl border border-card-border bg-white p-3 text-secondary-text transition hover:border-primary hover:text-primary ${className}`} type="button" {...props}>
    {Icon && <Icon className="h-4 w-4" />}
    {label && <span className="ml-2 text-sm">{label}</span>}
  </button>
)

export default IconButton
