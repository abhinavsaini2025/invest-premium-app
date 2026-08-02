import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import PlanCard from '../../components/cards/PlanCard.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const InvestmentPlans = () => {
  return (
    <DashboardLayout>
      <PageTitle title="Investment Plans" subtitle="Choose a plan that matches your goals and horizon." />
      <div className="grid gap-6 lg:grid-cols-3">
        <PlanCard
          title="Starter Plan"
          amount="$2,500"
          features={[ '12% annual returns', '3 month duration', 'Low risk' ]}
          link={<Link to={routes.planDetails}><PrimaryButton>View plan</PrimaryButton></Link>}
        />
        <PlanCard
          title="Gold Plan"
          amount="$5,000"
          features={[ '18% annual returns', '6 month duration', 'Balanced growth' ]}
          link={<Link to={routes.planDetails}><PrimaryButton>View plan</PrimaryButton></Link>}
        />
        <PlanCard
          title="Growth Plan"
          amount="$10,000"
          features={[ '24% annual returns', '12 month duration', 'Long term focus' ]}
          link={<Link to={routes.planDetails}><PrimaryButton>View plan</PrimaryButton></Link>}
        />
      </div>
    </DashboardLayout>
  )
}

export default InvestmentPlans
