import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Card from '../../components/layout/Card.jsx'

const TransactionDetails = () => (
  <DashboardLayout>
    <PageTitle title="Transaction Details" subtitle="Review the details of a selected transaction." />
    <Card>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-secondary-text">Reference</p>
          <p className="mt-2 text-lg font-semibold text-primary-text">TXN-001</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-secondary-text">Status</p>
          <p className="mt-2 text-lg font-semibold text-primary-text">Completed</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-50 p-5">
          <p className="text-sm text-secondary-text">Amount</p>
          <p className="mt-2 text-lg font-semibold text-primary-text">$1,500</p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5">
          <p className="text-sm text-secondary-text">Payment method</p>
          <p className="mt-2 text-lg font-semibold text-primary-text">Credit card</p>
        </div>
      </div>
    </Card>
  </DashboardLayout>
)

export default TransactionDetails
