import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Input from '../../components/form/Input.jsx'
import Dropdown from '../../components/form/Dropdown.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const RechargeWallet = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Recharge Wallet" subtitle="Top up your wallet to invest and make transfers faster." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.paymentSuccess) }} className="space-y-5">
          <Input label="Amount" placeholder="$1,000" name="amount" />
          <Dropdown label="Payment method" options={[{ label: 'Credit card', value: 'card' }, { label: 'UPI', value: 'upi' }, { label: 'Net banking', value: 'bank' }]} />
          <PrimaryButton className="w-full">Complete payment</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default RechargeWallet
