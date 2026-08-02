import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const TermsOfService = () => (
  <DashboardLayout>
    <PageTitle title="Terms of service" subtitle="Read the InvestKro terms and conditions." />
    <Card>
      <div className="space-y-4 text-sm text-secondary-text">
        <p>This page contains placeholder terms of service content for the InvestKro application skeleton. Update with real policy text during integration.</p>
      </div>
    </Card>
  </DashboardLayout>
)

export default TermsOfService
