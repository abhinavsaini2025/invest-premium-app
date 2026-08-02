import { useLocation } from 'react-router-dom'
import Container from './Container.jsx'
import PageWrapper from './PageWrapper.jsx'
import Header from '../components/layout/Header.jsx'
import BottomNavigation from '../components/layout/BottomNavigation.jsx'
import routes from '../constants/routes.js'
import useAppContext from '../context/useAppContext.jsx'

const DashboardLayout = ({ children }) => {
  const location = useLocation()
  const { user } = useAppContext()

  const mobileLinks = [
    { label: 'Home', path: routes.dashboard },
    { label: 'Plans', path: routes.investmentPlans },
    { label: 'Wallet', path: routes.walletOverview },
    { label: 'Support', path: routes.helpCenter },
    { label: 'Profile', path: routes.userProfile },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-primary-text">
      <Header user={user} />
      <div className="mx-auto max-w-md px-4 pb-28 pt-4">
        <PageWrapper>
          <Container>{children}</Container>
        </PageWrapper>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden">
        <BottomNavigation items={mobileLinks} currentPath={location.pathname} />
      </div>
    </div>
  )
}

export default DashboardLayout
