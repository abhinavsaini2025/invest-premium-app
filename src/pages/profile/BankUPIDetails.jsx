import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const BankUPIDetails = () => (
  <DashboardLayout>
    <PageTitle title="Bank & UPI details" subtitle="Manage your payout methods and payment accounts." />
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.18em] text-secondary-text">Saved bank account</p>
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-primary-text">
            HDFC Bank · **** 1234
          </div>
          <Link to={routes.addBankAccount}>
            <PrimaryButton className="w-full">Add new bank</PrimaryButton>
          </Link>
        </div>
      </Card>
      <Card>
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.18em] text-secondary-text">Saved UPI</p>
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-primary-text">
            ariana@upi
          </div>
          <Link to={routes.addUPIID}>
            <PrimaryButton className="w-full">Add UPI ID</PrimaryButton>
          </Link>
        </div>
      </Card>
    </div>
  </DashboardLayout>
)

export default BankUPIDetails
