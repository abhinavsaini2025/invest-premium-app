import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import Card from '../../components/layout/Card.jsx'
import routes from '../../constants/routes.js'

const GoldPlanDetails = () => (
  <DashboardLayout>
    <PageTitle title="Gold Plan Details" subtitle="Review the plan details before confirming your investment." />
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <Card>
        <div className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-secondary-text">Plan Overview</p>
            <h2 className="mt-3 text-2xl font-semibold text-primary-text">Gold Growth Plan</h2>
            <p className="mt-2 text-sm text-secondary-text">A balanced investment package for mid-term growth and dynamic earning potential.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-secondary-text">Min commitment</p>
              <p className="mt-2 text-xl font-semibold text-primary-text">$5,000</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-secondary-text">Expected return</p>
              <p className="mt-2 text-xl font-semibold text-primary-text">18%</p>
            </div>
          </div>
          <div className="space-y-3 rounded-3xl bg-slate-50 p-5">
            <p className="text-sm font-semibold text-primary-text">Key benefits</p>
            <ul className="space-y-2 text-sm text-secondary-text">
              <li>• Diversified portfolio allocation</li>
              <li>• Monthly performance reviews</li>
              <li>• Priority support and advisory</li>
            </ul>
          </div>
        </div>
      </Card>
      <Card>
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-secondary-text">Investment summary</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-secondary-text"><span>Selected plan</span><span>Gold</span></div>
            <div className="flex items-center justify-between text-sm text-secondary-text"><span>Amount</span><span>$5,000</span></div>
            <div className="flex items-center justify-between text-sm text-secondary-text"><span>Duration</span><span>6 months</span></div>
            <div className="flex items-center justify-between text-sm font-semibold text-primary-text"><span>Estimated return</span><span>$900</span></div>
          </div>
          <Link to={routes.confirmInvestment}>
            <PrimaryButton className="w-full">Confirm investment</PrimaryButton>
          </Link>
        </div>
      </Card>
    </div>
  </DashboardLayout>
)

export default GoldPlanDetails
