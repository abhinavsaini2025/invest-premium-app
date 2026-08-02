const RadioButton = ({ label, name, value, ...props }) => (
  <label className="flex cursor-pointer items-center gap-3 text-sm text-secondary-text">
    <input type="radio" name={name} value={value} className="h-4 w-4 rounded-full border-input-border text-primary focus:ring-input-focus" {...props} />
    <span>{label}</span>
  </label>
)

export default RadioButton
