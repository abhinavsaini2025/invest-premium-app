import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const ConfirmInvestment = () => (
  <DashboardLayout>
    <PageTitle title="Confirm Investment" subtitle="Review your investment summary to confirm." />
    <Card>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary-text">Plan</p>
            <p className="mt-2 text-lg font-semibold text-primary-text">Gold Plan</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary-text">Amount</p>
            <p className="mt-2 text-lg font-semibold text-primary-text">$5,000</p>
          </div>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5 text-sm text-secondary-text">
          Confirming this investment will allocate funds to the Gold Growth Plan and add it to your active portfolio. You can review it again in the active investments section.
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to={routes.investmentSuccess} className="w-full">
            <PrimaryButton className="w-full">Complete investment</PrimaryButton>
          </Link>
          <Link to={routes.investmentPlans} className="w-full">
            <button className="w-full rounded-3xl border border-card-border bg-white px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-slate-100">Back to plans</button>
          </Link>
        </div>
      </div>
    </Card>
  </DashboardLayout>
)

export default ConfirmInvestment
