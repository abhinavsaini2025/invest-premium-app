import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import Input from '../../components/form/Input.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const Register = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout title="Create Account" subtitle="Start your journey with premium investment tools." backTo={routes.welcome}>
      <div className="rounded-[28px] border border-card-border bg-slate-50 p-5 shadow-card">
        <p className="text-xs uppercase tracking-[0.3em] text-secondary-text">Start your journey</p>
        <h2 className="mt-3 text-2xl font-semibold text-primary-text">Create Account</h2>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); navigate(routes.otp) }} className="space-y-5">
        <Input label="Full Name" placeholder="Enter your legal name" name="name" />
        <Input label="Email Address" placeholder="name@example.com" name="email" />
        <Input label="Mobile Number" placeholder="+1 (555) 000-0000" name="phone" />
        <PrimaryButton type="submit" className="w-full">Create Account →</PrimaryButton>
      </form>
      <p className="mt-4 text-center text-sm text-secondary-text">
        Already have an account? <Link to={routes.login} className="text-primary font-semibold">Login</Link>
      </p>
      <div className="mt-6 rounded-[28px] border border-card-border bg-slate-50 p-4 text-center text-sm text-secondary-text shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-white px-3 py-2 text-primary shadow-sm">Safe</span>
          <span className="rounded-full bg-white px-3 py-2 text-primary shadow-sm">Fast</span>
          <span className="rounded-full bg-white px-3 py-2 text-primary shadow-sm">24/7</span>
        </div>
        <p className="font-semibold text-secondary-text">Secure encryption</p>
      </div>
    </AuthLayout>
  )
}

export default Register
