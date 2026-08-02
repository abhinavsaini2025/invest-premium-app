import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import Checkbox from '../../components/form/Checkbox.jsx'

const NotificationSettings = () => (
  <DashboardLayout>
    <PageTitle title="Notification settings" subtitle="Configure the alerts that matter most to you." />
    <Card>
      <div className="space-y-4">
        <Checkbox label="Email notifications" />
        <Checkbox label="Push notifications" />
        <Checkbox label="Product updates" />
        <Checkbox label="Weekly performance summary" />
      </div>
    </Card>
  </DashboardLayout>
)

export default NotificationSettings
