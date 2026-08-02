import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const PrivacyPolicy = () => (
  <DashboardLayout>
    <PageTitle title="Privacy policy" subtitle="Review how we handle your personal information." />
    <Card>
      <div className="space-y-4 text-sm text-secondary-text">
        <p>This page contains placeholder privacy policy content for the InvestKro application skeleton. Replace this with the final privacy policy when available.</p>
      </div>
    </Card>
  </DashboardLayout>
)

export default PrivacyPolicy
