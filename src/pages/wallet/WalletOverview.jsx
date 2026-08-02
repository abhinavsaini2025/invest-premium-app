import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import WalletCard from '../../components/cards/WalletCard.jsx'
import TransactionCard from '../../components/cards/TransactionCard.jsx'
import useAppContext from '../../context/useAppContext.jsx'
import routes from '../../constants/routes.js'

const WalletOverview = () => {
  const { appData } = useAppContext()

  return (
    <DashboardLayout>
      <PageTitle title="Wallet Overview" subtitle="Review your balance, recharge options, and activity." />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <WalletCard summary={appData.walletSummary} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Link to={routes.rechargeWallet} className="rounded-3xl bg-primary px-5 py-5 text-center text-sm font-semibold text-white transition hover:bg-primary/95">Recharge Wallet</Link>
            <Link to={routes.transactionHistory} className="rounded-3xl bg-slate-50 px-5 py-5 text-center text-sm font-semibold text-primary-text transition hover:bg-slate-100">Transaction History</Link>
            <Link to={routes.withdrawMoney} className="rounded-3xl bg-slate-50 px-5 py-5 text-center text-sm font-semibold text-primary-text transition hover:bg-slate-100">Withdraw Money</Link>
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-primary-text">Recent transactions</h2>
          <div className="space-y-4">
            {appData.recentTransactions.map((transaction) => (
              <TransactionCard key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default WalletOverview
