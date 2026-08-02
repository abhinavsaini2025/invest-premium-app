import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const referralItems = [
  { name: 'Aiden Sharma', reward: '$45', date: 'Today' },
  { name: 'Maya Patel', reward: '$50', date: 'Yesterday' },
  { name: 'Noah Lee', reward: '$35', date: '2 days ago' },
]

const ReferralHistory = () => (
  <DashboardLayout>
    <PageTitle title="Referral history" subtitle="See all referral activity and rewards." />
    <div className="grid gap-6 lg:grid-cols-2">
      {referralItems.map((item, index) => (
        <Card key={index}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-primary-text">{item.name}</p>
              <p className="mt-1 text-sm text-secondary-text">{item.date}</p>
            </div>
            <p className="text-sm font-semibold text-primary-text">{item.reward}</p>
          </div>
        </Card>
      ))}
    </div>
  </DashboardLayout>
)

export default ReferralHistory
