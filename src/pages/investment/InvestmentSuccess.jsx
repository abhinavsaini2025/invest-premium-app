import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const InvestmentSuccess = () => (
  <DashboardLayout>
    <PageTitle title="Investment successful" subtitle="Your new investment has been added to your portfolio." />
    <Card>
      <div className="space-y-6 text-center">
        <p className="text-lg font-semibold text-success">Success!</p>
        <p className="text-sm text-secondary-text">Your investment has been confirmed. You can review its performance from your active investments section.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to={routes.activeInvestments}>
            <PrimaryButton className="w-full">View active investments</PrimaryButton>
          </Link>
          <Link to={routes.dashboard}>
            <button className="w-full rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-slate-100">Back to dashboard</button>
          </Link>
        </div>
      </div>
    </Card>
  </DashboardLayout>
)

export default InvestmentSuccess
