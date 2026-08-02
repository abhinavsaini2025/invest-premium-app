import StatusBadge from '../display/StatusBadge.jsx'
import { formatCurrency } from '../../utils/format.js'

const InvestmentCard = ({ plan }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-secondary-text">{plan.name}</p>
        <h3 className="mt-2 text-2xl font-semibold text-primary-text">{formatCurrency(plan.amount)}</h3>
        <p className="mt-2 text-sm text-secondary-text">Estimated returns {formatCurrency(plan.returns)}</p>
      </div>
      <StatusBadge label={plan.status} variant={plan.status === 'active' ? 'success' : plan.status === 'pending' ? 'warning' : 'neutral'} />
    </div>
  </div>
)

export default InvestmentCard
