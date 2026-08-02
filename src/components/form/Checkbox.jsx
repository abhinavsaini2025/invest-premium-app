const Checkbox = ({ label, className = '', ...props }) => (
  <label className={`flex cursor-pointer items-center gap-3 text-sm text-secondary-text ${className}`}>
    <input type="checkbox" className="h-4 w-4 rounded border-input-border text-primary focus:ring-input-focus" {...props} />
    <span>{label}</span>
  </label>
)

export default Checkbox
