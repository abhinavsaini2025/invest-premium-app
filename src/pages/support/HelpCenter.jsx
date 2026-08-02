import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const helpTopics = [
  { title: 'Getting started', description: 'How to register and set up your first investment.' },
  { title: 'Wallet tips', description: 'Recharge, withdraw, and manage transactions with ease.' },
  { title: 'Referral program', description: 'Invite friends and earn rewards from referrals.' },
]

const HelpCenter = () => (
  <DashboardLayout>
    <PageTitle title="Help center" subtitle="Browse articles and FAQs for common questions." />
    <div className="grid gap-6 lg:grid-cols-3">
      {helpTopics.map((topic, index) => (
        <Card key={index}>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-primary-text">{topic.title}</h3>
            <p className="text-sm text-secondary-text">{topic.description}</p>
          </div>
        </Card>
      ))}
    </div>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Link to={routes.aiAssistant} className="w-full sm:w-auto">
        <PrimaryButton className="w-full">Chat with assistant</PrimaryButton>
      </Link>
      <Link to={routes.supportTickets} className="w-full sm:w-auto">
        <button className="w-full rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-slate-100">View support tickets</button>
      </Link>
    </div>
  </DashboardLayout>
)

export default HelpCenter
