import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const AIChatAssistant = () => (
  <DashboardLayout>
    <PageTitle title="AI chat assistant" subtitle="Ask questions and get guidance from the assistant." />
    <Card>
      <div className="space-y-5">
        <p className="text-sm text-secondary-text">The AI assistant is ready to help you understand investment plans, wallet flows, referral rewards, and support processes. Use this interface to prototype chat-driven guidance.</p>
        <div className="rounded-3xl bg-slate-50 p-6 text-sm text-secondary-text">Chat assistant placeholder interface.</div>
      </div>
    </Card>
  </DashboardLayout>
)

export default AIChatAssistant
