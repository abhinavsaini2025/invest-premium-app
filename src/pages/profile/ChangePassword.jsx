import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import PasswordInput from '../../components/form/PasswordInput.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const ChangePassword = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <PageTitle title="Change password" subtitle="Update your password to keep your account secure." />
      <Card>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.userProfile) }} className="space-y-5">
          <PasswordInput label="Current password" placeholder="Current password" name="currentPassword" />
          <PasswordInput label="New password" placeholder="New password" name="newPassword" />
          <PasswordInput label="Confirm new password" placeholder="Confirm password" name="confirmNewPassword" />
          <PrimaryButton className="w-full">Update password</PrimaryButton>
        </form>
      </Card>
    </DashboardLayout>
  )
}

export default ChangePassword
