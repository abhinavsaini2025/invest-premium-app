const PasswordInput = ({ label, placeholder, className = '', ...props }) => (
  <label className="block text-sm font-medium text-primary-text">
    {label && <span className="mb-2 block text-sm text-secondary-text">{label}</span>}
    <input
      type="password"
      className={`w-full rounded-3xl border border-input-border bg-white px-4 py-3 text-sm text-primary-text outline-none transition focus:border-input-focus focus:ring-2 focus:ring-input-focus/20 ${className}`}
      placeholder={placeholder}
      {...props}
    />
  </label>
)

export default PasswordInput
