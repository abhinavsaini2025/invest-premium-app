import { Link } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import SecondaryButton from '../../components/buttons/SecondaryButton.jsx'
import routes from '../../constants/routes.js'

const SplashScreen = () => (
  <AuthLayout title="Invest Premium" subtitle="Elevating your wealth">
    <div className="space-y-6">
      <div className="rounded-[32px] border border-card-border bg-slate-50 p-5 shadow-card">
        <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-100 via-white to-slate-50 p-5">
          <div className="flex h-40 items-end justify-between gap-4 rounded-[28px] border border-white/70 bg-white/80 p-4 shadow-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-secondary-text">Portfolio Growth</p>
              <p className="mt-2 text-3xl font-semibold text-primary">+24.8%</p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100 text-blue-700 shadow-sm">
              📈
            </div>
          </div>
        </div>
      </div>
      <Link to={routes.welcome}>
        <PrimaryButton className="w-full">Get Started →</PrimaryButton>
      </Link>
      <Link to={routes.login}>
        <SecondaryButton className="w-full">Login</SecondaryButton>
      </Link>
      <div className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-secondary-text">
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

export default SplashScreen
