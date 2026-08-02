const Dropdown = ({ label, options = [], className = '', ...props }) => (
  <label className="block text-sm font-medium text-primary-text">
    {label && <span className="mb-2 block text-sm text-secondary-text">{label}</span>}
    <select className={`w-full rounded-3xl border border-input-border bg-white px-4 py-3 text-sm text-primary-text outline-none transition focus:border-input-focus focus:ring-2 focus:ring-input-focus/20 ${className}`} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
)

export default Dropdown
