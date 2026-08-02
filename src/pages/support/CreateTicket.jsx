import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Input from '../../components/form/Input.jsx'
import Dropdown from '../../components/form/Dropdown.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const CreateTicket = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Create ticket" subtitle="Submit a new support request with a short description." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.supportTickets) }} className="space-y-5">
          <Dropdown label="Category" options={[{ label: 'Wallet', value: 'wallet' }, { label: 'Investment', value: 'investment' }, { label: 'Account', value: 'account' }]} />
          <Input label="Subject" placeholder="Describe your request" name="subject" />
          <Input label="Details" placeholder="Add additional information" name="details" />
          <PrimaryButton className="w-full">Submit ticket</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default CreateTicket
