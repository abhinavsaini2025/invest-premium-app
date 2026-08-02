const StatusBadge = ({ label, variant = 'neutral', className = '' }) => {
  const palette = {
    success: 'bg-success/15 text-success',
    warning: 'bg-warning/15 text-warning',
    danger: 'bg-danger/15 text-danger',
    info: 'bg-info/15 text-info',
    neutral: 'bg-slate-100 text-secondary-text',
  }

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${palette[variant] || palette.neutral} ${className}`}>{label}</span>
}

export default StatusBadge
