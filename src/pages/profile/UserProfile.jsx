import { Link } from 'react-router-dom'
import DashboardLayout from '../../layout/DashboardLayout.jsx'
import PageTitle from '../../components/layout/PageTitle.jsx'
import ProfileCard from '../../components/cards/ProfileCard.jsx'
import Card from '../../components/layout/Card.jsx'
import useAppContext from '../../context/useAppContext.jsx'
import routes from '../../constants/routes.js'

const UserProfile = () => {
  const { user } = useAppContext()

  return (
    <DashboardLayout>
      <PageTitle title="User profile" subtitle="Review account details and update your personal settings." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="space-y-5">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-secondary-text">Account details</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Full name</p>
                  <p className="mt-2 text-sm font-medium text-primary-text">{user.name}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-secondary-text">Email</p>
                  <p className="mt-2 text-sm font-medium text-primary-text">{user.email}</p>
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Link to={routes.editProfile} className="rounded-3xl bg-slate-100 px-4 py-4 text-center text-sm font-semibold text-primary-text transition hover:bg-slate-200">Edit profile</Link>
              <Link to={routes.changePassword} className="rounded-3xl bg-slate-100 px-4 py-4 text-center text-sm font-semibold text-primary-text transition hover:bg-slate-200">Change password</Link>
              <Link to={routes.bankUPIDetails} className="rounded-3xl bg-slate-100 px-4 py-4 text-center text-sm font-semibold text-primary-text transition hover:bg-slate-200">Bank & UPI</Link>
            </div>
          </div>
        </Card>
        <ProfileCard user={user} />
      </div>
    </DashboardLayout>
  )
}

export default UserProfile
