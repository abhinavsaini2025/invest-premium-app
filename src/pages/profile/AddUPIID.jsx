import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Input from '../../components/form/Input.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const AddUPIID = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Add UPI ID" subtitle="Add a UPI ID to pay or receive funds instantly." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.bankUPIDetails) }} className="space-y-5">
          <Input label="UPI ID" placeholder="ariana@upi" name="upiId" />
          <PrimaryButton className="w-full">Save UPI ID</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default AddUPIID
