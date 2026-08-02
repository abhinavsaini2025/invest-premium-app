import { Link } from 'react-router-dom'
import { FaChartLine, FaWallet, FaHandshake, FaLifeRing, FaUser } from 'react-icons/fa'
import routes from '../../constants/routes.js'

const links = [
  { label: 'Dashboard', icon: FaChartLine, path: routes.dashboard },
  { label: 'Investments', icon: FaHandshake, path: routes.investmentPlans },
  { label: 'Wallet', icon: FaWallet, path: routes.walletOverview },
  { label: 'Referrals', icon: FaUser, path: routes.referralDashboard },
  { label: 'Support', icon: FaLifeRing, path: routes.helpCenter },
]

const Sidebar = () => (
  <div className="space-y-6 rounded-[32px] border border-card-border bg-white p-5 shadow-card">
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-secondary-text">Navigation</p>
      <h2 className="mt-3 text-xl font-semibold text-primary-text">Controls</h2>
    </div>
    <nav className="space-y-2">
      {links.map((item) => {
        const Icon = item.icon
        return (
          <Link key={item.path} to={item.path} className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-secondary-text transition hover:bg-slate-100 hover:text-primary">
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
    <div className="rounded-3xl bg-slate-50 p-4">
      <p className="text-sm font-semibold text-primary-text">Need quick help?</p>
      <p className="mt-2 text-sm text-secondary-text">Open a ticket with the support team or review the help center.</p>
      <Link to={routes.helpCenter} className="mt-4 inline-flex rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90">
        Visit Support
      </Link>
    </div>
  </div>
)

export default Sidebar
