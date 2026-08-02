import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const LoginWithPassword = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Enter your credentials to access your account securely."
      backTo={routes.login}
    >
      <form onSubmit={(event) => { event.preventDefault(); navigate(routes.dashboard) }} className="space-y-5">
        <label className="block text-sm font-medium text-primary-text">
          <span className="mb-2 block text-sm text-secondary-text">Mobile Number</span>
          <div className="flex gap-3">
            <button type="button" className="inline-flex items-center rounded-3xl border border-input-border bg-slate-50 px-4 text-sm text-primary-text">
              +1
            </button>
            <input
              type="tel"
              value="000 000 0000"
              readOnly
              className="w-full cursor-not-allowed rounded-3xl border border-input-border bg-slate-50 px-4 py-3 text-sm text-primary-text outline-none"
            />
          </div>
        </label>
        <label className="block text-sm font-medium text-primary-text">
          <div className="mb-2 flex items-center justify-between text-sm text-secondary-text">
            <span>Password</span>
            <Link to={routes.forgotPassword} className="text-primary font-semibold">Forgot Password?</Link>
          </div>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-secondary-text">🔒</span>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full rounded-3xl border border-input-border bg-white px-12 py-3 text-sm text-primary-text outline-none transition focus:border-input-focus focus:ring-2 focus:ring-input-focus/20"
            />
            <button type="button" className="absolute inset-y-0 right-4 inline-flex items-center text-secondary-text">👁️</button>
          </div>
        </label>
        <PrimaryButton type="submit" className="w-full">Login →</PrimaryButton>
      </form>
      <div className="mt-6 text-center text-sm text-secondary-text">
        Don't have an account? <Link to={routes.register} className="text-primary font-semibold">Create one</Link>
      </div>
    </AuthLayout>
  )
}

export default LoginWithPassword
