import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import Table from '../../components/display/Table.jsx'
import { recentTransactions } from '../../services/mockData.js'

const TransactionHistory = () => {
  const columns = [
    { key: 'id', title: 'Transaction' },
    { key: 'type', title: 'Type' },
    { key: 'amount', title: 'Amount' },
    { key: 'status', title: 'Status' },
    { key: 'date', title: 'Date' },
  ]

  return (
    <DashboardLayout>
      <PageTitle title="Transaction History" subtitle="Browse all wallet activity and payment records." />
      <Table columns={columns} rows={recentTransactions} />
    </DashboardLayout>
  )
}

export default TransactionHistory
