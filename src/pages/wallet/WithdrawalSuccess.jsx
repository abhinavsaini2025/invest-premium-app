import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const WithdrawalSuccess = () => (
  <DashboardLayout>
    <PageTitle title="Withdrawal successful" subtitle="Your withdrawal request has been submitted." />
    <Card>
      <div className="space-y-6 text-center">
        <p className="text-lg font-semibold text-success">Request received</p>
        <p className="text-sm text-secondary-text">Your withdrawal is being processed. Check the status page for updates and estimated arrival time.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to={routes.withdrawalStatus}>
            <PrimaryButton className="w-full">View withdrawal status</PrimaryButton>
          </Link>
          <Link to={routes.walletOverview}>
            <button className="w-full rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-slate-100">Back to wallet</button>
          </Link>
        </div>
      </div>
    </Card>
  </DashboardLayout>
)

export default WithdrawalSuccess
