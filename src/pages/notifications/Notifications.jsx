import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import NotificationCard from '../../components/cards/NotificationCard.jsx'
import { notifications } from '../../services/mockData.js'

const Notifications = () => (
  <DashboardLayout>
    <PageTitle title="Notifications" subtitle="Recent alerts, reminders, and system updates." />
    <div className="space-y-4">
      {notifications.map((item) => (
        <NotificationCard key={item.id} item={item} />
      ))}
    </div>
  </DashboardLayout>
)

export default Notifications
