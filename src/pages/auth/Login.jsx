import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const Login = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Securely log in to manage your high-performance portfolio."
      backTo={routes.welcome}
    >
      <form onSubmit={(event) => { event.preventDefault(); navigate(routes.loginPassword) }} className="space-y-5">
        <label className="block text-sm font-medium text-primary-text">
          <span className="mb-2 block text-sm text-secondary-text">Mobile Number</span>
          <div className="flex gap-3">
            <button type="button" className="inline-flex items-center rounded-3xl border border-input-border bg-slate-50 px-4 text-sm text-primary-text">
              +1
            </button>
            <input
              type="tel"
              placeholder="000 000 0000"
              className="w-full rounded-3xl border border-input-border bg-white px-4 py-3 text-sm text-primary-text outline-none transition focus:border-input-focus focus:ring-2 focus:ring-input-focus/20"
            />
          </div>
        </label>
        <PrimaryButton type="submit" className="w-full">Continue</PrimaryButton>
      </form>
      <div className="relative py-6">
        <div className="absolute inset-x-12 top-1/2 h-px bg-slate-200" />
        <span className="relative mx-auto inline-flex bg-white px-3 text-sm text-secondary-text">OR CONNECT WITH</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="inline-flex items-center justify-center rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text shadow-sm transition hover:bg-slate-100">
          <span className="mr-2 text-lg">G</span>
          Google
        </button>
        <button type="button" className="inline-flex items-center justify-center rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text shadow-sm transition hover:bg-slate-100">
          <span className="mr-2 text-lg"></span>
          Apple
        </button>
      </div>
      <div className="mt-4 text-center text-sm text-secondary-text">
        Don't have an account? <Link to={routes.register} className="text-primary font-semibold">Create one</Link>
      </div>
      <div className="mt-3 text-center">
        <Link to={routes.loginPassword} className="text-sm font-semibold text-primary">Login with Password</Link>
      </div>
    </AuthLayout>
  )
}

export default Login
