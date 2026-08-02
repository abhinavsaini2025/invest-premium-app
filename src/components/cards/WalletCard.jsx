import { formatCurrency } from '../../utils/format.js'

const WalletCard = ({ summary }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-6 shadow-card">
    <p className="text-sm uppercase tracking-[0.3em] text-secondary-text">Wallet Balance</p>
    <h3 className="mt-4 text-3xl font-semibold text-primary-text">{formatCurrency(summary.balance)}</h3>
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      <div className="rounded-3xl bg-slate-50 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Total Investment</p>
        <p className="mt-2 text-lg font-semibold text-primary-text">{formatCurrency(summary.totalInvestment)}</p>
      </div>
      <div className="rounded-3xl bg-slate-50 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Total Returns</p>
        <p className="mt-2 text-lg font-semibold text-primary-text">{formatCurrency(summary.totalReturns)}</p>
      </div>
      <div className="rounded-3xl bg-slate-50 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Today's Earnings</p>
        <p className="mt-2 text-lg font-semibold text-primary-text">{formatCurrency(summary.todaysEarnings)}</p>
      </div>
    </div>
  </div>
)

export default WalletCard
