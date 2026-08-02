import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const PaymentSuccess = () => (
  <DashboardLayout>
    <PageTitle title="Payment successful" subtitle="Your wallet has been credited successfully." />
    <Card>
      <div className="space-y-6 text-center">
        <p className="text-lg font-semibold text-success">Payment completed</p>
        <p className="text-sm text-secondary-text">Your wallet balance has been updated. You can now continue investing or view transaction details.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to={routes.walletOverview}>
            <PrimaryButton className="w-full">View wallet</PrimaryButton>
          </Link>
          <Link to={routes.transactionHistory}>
            <button className="w-full rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-slate-100">Transaction history</button>
          </Link>
        </div>
      </div>
    </Card>
  </DashboardLayout>
)

export default PaymentSuccess
