import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const ReferralDashboard = () => (
  <DashboardLayout>
    <PageTitle title="Referral dashboard" subtitle="Manage your referral earnings and referral links." />
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-secondary-text">Referral summary</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Active referrals</p>
              <p className="mt-2 text-2xl font-semibold text-primary-text">18</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Referral rewards</p>
              <p className="mt-2 text-2xl font-semibold text-primary-text">$1,240</p>
            </div>
          </div>
          <Link to={routes.referralHistory}>
            <PrimaryButton className="w-full">View referral history</PrimaryButton>
          </Link>
        </div>
      </Card>
      <Card>
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-secondary-text">Invite friends</p>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-secondary-text">
            Share your referral link to earn rewards when friends join the platform and make their first investment.
          </div>
          <div className="rounded-3xl border border-card-border bg-white p-4 text-sm text-primary-text">https://investkro.com/referral/ARI123</div>
          <PrimaryButton className="w-full">Copy referral link</PrimaryButton>
        </div>
      </Card>
    </div>
  </DashboardLayout>
)

export default ReferralDashboard
