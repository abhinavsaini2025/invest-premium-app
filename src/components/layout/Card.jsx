const Card = ({ title, subtitle, children, className = '' }) => (
  <div className={`rounded-[28px] border border-card-border bg-white p-6 shadow-card ${className}`}>
    {(title || subtitle) && (
      <div className="mb-5">
        {title && <h3 className="text-lg font-semibold text-primary-text">{title}</h3>}
        {subtitle && <p className="mt-2 text-sm text-secondary-text">{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
)

export default Card
