import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import ProgressBar from '../../components/display/ProgressBar.jsx'

const WithdrawalStatus = () => (
  <DashboardLayout>
    <PageTitle title="Withdrawal status" subtitle="Track the progress of your payout request." />
    <Card>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.2em] text-secondary-text">Current status</p>
          <p className="text-2xl font-semibold text-primary-text">Processing</p>
        </div>
        <ProgressBar value={64} />
        <p className="text-sm text-secondary-text">The payout request is being processed and will be completed within the next business day.</p>
      </div>
    </Card>
  </DashboardLayout>
)

export default WithdrawalStatus
