const OTPInput = ({ label, className = '', ...props }) => (
  <label className="block text-sm font-medium text-primary-text">
    {label && <span className="mb-2 block text-sm text-secondary-text">{label}</span>}
    <div className={`grid grid-cols-6 gap-3 ${className}`}>
      {Array.from({ length: 6 }).map((_, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength="1"
          className="h-16 w-full rounded-3xl border border-input-border bg-white text-center text-2xl font-semibold text-primary-text outline-none transition focus:border-input-focus focus:ring-2 focus:ring-input-focus/20"
          {...props}
        />
      ))}
    </div>
  </label>
)

export default OTPInput
