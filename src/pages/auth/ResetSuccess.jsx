import { Link } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const ResetSuccess = () => (
  <AuthLayout title="Password reset successful" subtitle="You can now sign in with your new password.">
    <div className="space-y-6">
      <p className="text-sm leading-7 text-secondary-text">
        Your password has been updated successfully. Return to login and continue tracking your investments.
      </p>
      <Link to={routes.login}>
        <PrimaryButton className="w-full">Go to login</PrimaryButton>
      </Link>
    </div>
  </AuthLayout>
)

export default ResetSuccess
