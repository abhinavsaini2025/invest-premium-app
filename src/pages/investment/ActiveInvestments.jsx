import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import InvestmentCard from '../../components/cards/InvestmentCard.jsx'
import useAppContext from '../../context/useAppContext.jsx'

const ActiveInvestments = () => {
  const { appData } = useAppContext()

  return (
    <DashboardLayout>
      <PageTitle title="Active Investments" subtitle="Track all investments and monitor their performance." />
      <div className="grid gap-6 lg:grid-cols-2">
        {appData.investments.map((investment) => (
          <InvestmentCard key={investment.id} plan={investment} />
        ))}
      </div>
    </DashboardLayout>
  )
}

export default ActiveInvestments
