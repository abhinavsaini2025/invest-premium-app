import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Input from '../../components/form/Input.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const EditProfile = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Edit profile" subtitle="Update your contact information and personal details." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.userProfile) }} className="space-y-5">
          <Input label="Full name" placeholder="Ariana James" name="name" />
          <Input label="Email address" placeholder="ariana.james@example.com" name="email" />
          <Input label="Phone number" placeholder="+1 555 012 345" name="phone" />
          <PrimaryButton className="w-full">Save changes</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default EditProfile
