import { Link } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import SecondaryButton from '../../components/buttons/SecondaryButton.jsx'
import routes from '../../constants/routes.js'

const WelcomeScreen = () => (
  <AuthLayout
    title="Invest with Confidence"
    subtitle="The smartest way to manage your investment plans and wallet in one place. Experience institutional-grade tools with a premium interface."
  >
    <div className="space-y-6">
      <div className="rounded-[32px] border border-card-border bg-slate-50 p-5 shadow-card">
        <div className="h-52 overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-100 via-white to-slate-50 p-5 shadow-inner">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="rounded-3xl bg-white/80 p-3 shadow-sm">💹</div>
              <div className="rounded-3xl bg-blue-100 p-3 shadow-sm">📊</div>
            </div>
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-secondary-text">Portfolio</p>
              <p className="text-3xl font-semibold text-primary-text">$1.2M</p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4">
        <Link to={routes.register}>
          <PrimaryButton className="w-full">Get Started →</PrimaryButton>
        </Link>
        <Link to={routes.login}>
          <SecondaryButton className="w-full">Login</SecondaryButton>
        </Link>
      </div>
      <div className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.3em] text-secondary-text">
        <span className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary" /> Secure
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-slate-400" /> Regulated
        </span>
      </div>
    </div>
  </AuthLayout>
)

export default WelcomeScreen
