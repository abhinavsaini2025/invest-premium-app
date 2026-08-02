import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Input from '../../components/form/Input.jsx'
import Dropdown from '../../components/form/Dropdown.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const WithdrawMoney = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Withdraw money" subtitle="Request a withdrawal and choose your payout method." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.withdrawalSuccess) }} className="space-y-5">
          <Input label="Amount" placeholder="$500" name="amount" />
          <Dropdown label="Withdrawal method" options={[{ label: 'Bank transfer', value: 'bank' }, { label: 'UPI', value: 'upi' }]} />
          <Input label="Account details" placeholder="Enter account or UPI ID" name="account" />
          <PrimaryButton className="w-full">Submit withdraw request</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default WithdrawMoney
