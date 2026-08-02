import { formatCurrency } from '../../utils/format.js'

const TransactionCard = ({ transaction }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-primary-text">{transaction.type}</p>
        <p className="mt-1 text-sm text-secondary-text">{transaction.date}</p>
      </div>
      <p className="text-lg font-semibold text-primary-text">{formatCurrency(transaction.amount)}</p>
    </div>
    <p className="mt-4 text-xs text-secondary-text">Status: {transaction.status}</p>
  </div>
)

export default TransactionCard
