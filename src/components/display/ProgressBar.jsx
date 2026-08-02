const ProgressBar = ({ value = 0 }) => (
  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${value}%` }} />
  </div>
)

export default ProgressBar
