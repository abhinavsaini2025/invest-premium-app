import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import SupportTicketCard from '../../components/cards/SupportTicketCard.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const ticketList = [
  { id: 1, subject: 'Unable to top up wallet', latestMessage: 'Support will respond shortly.', category: 'Wallet', status: 'Open', updated: '1 hour ago' },
  { id: 2, subject: 'Update bank details', latestMessage: 'Your bank account was verified.', category: 'Account', status: 'Resolved', updated: '2 days ago' },
]

const SupportTickets = () => (
  <DashboardLayout>
    <PageTitle title="Support tickets" subtitle="Review open tickets and recent support conversations." />
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to={routes.createTicket} className="w-full sm:w-auto">
          <PrimaryButton className="w-full">Create new ticket</PrimaryButton>
        </Link>
      </div>
      {ticketList.map((ticket) => (
        <Link key={ticket.id} to={routes.ticketHistory}>
          <SupportTicketCard ticket={ticket} />
        </Link>
      ))}
    </div>
  </DashboardLayout>
)

export default SupportTickets
