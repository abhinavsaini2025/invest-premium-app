import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const AboutApp = () => (
  <DashboardLayout>
    <PageTitle title="About InvestKro" subtitle="Learn more about the platform and available features." />
    <Card>
      <div className="space-y-4 text-sm text-secondary-text">
        <p>InvestKro is built as a scalable modern fintech frontend with reusable components, centralized theme tokens, and complete routing structure.</p>
        <p>The current version provides a placeholder layout and navigation ready for API integration.</p>
      </div>
    </Card>
  </DashboardLayout>
)

export default AboutApp
