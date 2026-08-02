import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import Input from '../../components/form/Input.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const ForgotPassword = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout title="Reset your password" subtitle="Enter your email and follow the instructions.">
      <form onSubmit={(event) => { event.preventDefault(); navigate(routes.resetSuccess) }} className="space-y-5">
        <Input label="Email address" placeholder="you@example.com" name="email" />
        <PrimaryButton className="w-full">Send reset link</PrimaryButton>
      </form>
      <p className="mt-4 text-center text-sm text-secondary-text">
        Return to <Link to={routes.login} className="text-primary underline">Login</Link>
      </p>
    </AuthLayout>
  )
}

export default ForgotPassword
