import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import Timeline from '../../components/display/Timeline.jsx'

const TicketConversationHistory = () => {
  const events = [
    { title: 'Ticket created', description: 'Your support request was submitted successfully.' },
    { title: 'Support replied', description: 'A support agent reviewed your request and provided the first answer.' },
    { title: 'Follow-up pending', description: 'Your ticket is under review and awaiting closure.' },
  ]

  return (
    <DashboardLayout>
      <PageTitle title="Ticket conversation" subtitle="View the full history of your support ticket." />
      <Card>
        <Timeline events={events} />
      </Card>
    </DashboardLayout>
  )
}

export default TicketConversationHistory
