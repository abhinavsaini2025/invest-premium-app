import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import PasswordInput from '../../components/form/PasswordInput.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const CreatePassword = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout title="Create your password" subtitle="Choose a strong password for your account.">
      <form onSubmit={(event) => { event.preventDefault(); navigate(routes.dashboard) }} className="space-y-5">
        <PasswordInput label="New password" placeholder="Create password" name="password" />
        <PasswordInput label="Confirm password" placeholder="Confirm password" name="confirmPassword" />
        <PrimaryButton className="w-full">Create password</PrimaryButton>
      </form>
    </AuthLayout>
  )
}

export default CreatePassword
