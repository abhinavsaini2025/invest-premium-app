import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import useAppContext from '../../context/useAppContext.jsx'
import { formatCurrency } from '../../utils/format.js'
import routes from '../../constants/routes.js'

const availablePlans = [
  { id: 'starter', name: 'Starter', daily: '₹60/Day', duration: '10 Days', min: '₹400', badge: 'New' },
  { id: 'silver', name: 'Silver', daily: '₹100/Day', duration: '15 Days', min: '₹800', badge: 'Popular' },
]

const HomeDashboard = () => {
  const { user, appData } = useAppContext()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-[32px] border border-card-border bg-white p-5 shadow-card">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-secondary-text">Good morning,</p>
              <h2 className="text-2xl font-semibold text-primary-text">{user.name}</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl border border-card-border bg-slate-50 px-3 py-2 text-sm text-secondary-text">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" /> Investor
            </div>
          </div>
        </div>

        <div className="rounded-[32px] bg-gradient-to-br from-slate-900 to-blue-700 p-6 text-white shadow-card">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Wallet Balance</p>
          <h1 className="mt-4 text-4xl font-semibold">{formatCurrency(appData.walletSummary.balance)}</h1>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[28px] bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Today's Earnings</p>
              <p className="mt-2 text-lg font-semibold">{formatCurrency(appData.walletSummary.todaysEarnings)}</p>
            </div>
            <div className="rounded-[28px] bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Total Earnings</p>
              <p className="mt-2 text-lg font-semibold">{formatCurrency(appData.walletSummary.totalReturns)}</p>
            </div>
            <div className="rounded-[28px] bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Active Plans</p>
              <p className="mt-2 text-lg font-semibold">{appData.investments.length}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button className="rounded-[28px] border border-card-border bg-white p-4 text-left shadow-sm transition hover:bg-slate-50">
            <p className="text-sm font-semibold text-primary-text">Quick Recharge</p>
            <p className="mt-1 text-xs text-secondary-text">Top Up Instant</p>
          </button>
          <button className="rounded-[28px] border border-card-border bg-white p-4 text-left shadow-sm transition hover:bg-slate-50">
            <p className="text-sm font-semibold text-primary-text">Quick Withdraw</p>
            <p className="mt-1 text-xs text-secondary-text">Instant payout</p>
          </button>
        </div>

        <div className="rounded-[32px] overflow-hidden border border-card-border bg-white shadow-card">
          <div className="bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.12),transparent_30%)] p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary-text">Special Offer</p>
            <h3 className="mt-3 text-xl font-semibold text-primary-text">Get 15% Bonus on your first Gold Plan.</h3>
          </div>
          <div className="h-40 bg-slate-100" />
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary-text">Investment Plans</h2>
          <Link to={routes.investmentPlans} className="text-primary text-sm font-semibold">See All</Link>
        </div>

        <div className="space-y-4">
          {availablePlans.map((plan) => (
            <div key={plan.id} className="rounded-[28px] border border-card-border bg-white p-5 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-primary-text">{plan.name}</p>
                  <p className="mt-2 text-sm text-secondary-text">Daily: {plan.daily} · Duration: {plan.duration}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-primary-text">{plan.badge}</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-secondary-text">Minimum Invest</p>
                  <p className="mt-2 text-lg font-semibold text-primary-text">{plan.min}</p>
                </div>
                <button className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Buy Now</button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-primary-text">Recent Transactions</h2>
            <Link to={routes.walletOverview} className="text-primary text-sm font-semibold">View All</Link>
          </div>
          <div className="space-y-3">
            {appData.recentTransactions.map((item) => {
              const amountSign = item.type === 'Withdrawal' ? '-' : '+'
              const amountClass = item.type === 'Withdrawal' ? 'text-red-500' : 'text-emerald-600'
              return (
                <div key={item.id} className="rounded-[28px] border border-card-border bg-white p-4 shadow-card">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-primary-text">{item.type}</p>
                      <p className="mt-1 text-xs text-secondary-text">{item.date}</p>
                    </div>
                    <p className={`text-sm font-semibold ${amountClass}`}>{amountSign}{formatCurrency(item.amount)}</p>
                  </div>
                  <p className="mt-3 text-xs text-secondary-text">{item.status}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default HomeDashboard
