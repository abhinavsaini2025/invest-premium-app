import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const InsufficientBalance = () => (
  <DashboardLayout>
    <PageTitle title="Insufficient balance" subtitle="Add funds to your wallet to continue investing." />
    <Card>
      <div className="space-y-4 text-sm text-secondary-text">
        <p>Your current wallet balance does not cover this purchase. Recharge your wallet and try again.</p>
      </div>
    </Card>
  </DashboardLayout>
)

export default InsufficientBalance
