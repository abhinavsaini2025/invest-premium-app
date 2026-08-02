import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Input from '../../components/form/Input.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const AddBankAccount = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Add bank account" subtitle="Add a bank account for withdrawals and payments." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.bankUPIDetails) }} className="space-y-5">
          <Input label="Account holder name" placeholder="Ariana James" name="holder" />
          <Input label="Bank name" placeholder="Bank name" name="bankName" />
          <Input label="Account number" placeholder="000123456789" name="accountNumber" />
          <Input label="IFSC code" placeholder="HDFC0001234" name="ifsc" />
          <PrimaryButton className="w-full">Save bank details</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default AddBankAccount
