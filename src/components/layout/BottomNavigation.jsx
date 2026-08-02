import { Link } from 'react-router-dom'
import { FaHome, FaBriefcase, FaWallet, FaLifeRing, FaUser } from 'react-icons/fa'

const iconMap = {
  Home: FaHome,
  Plans: FaBriefcase,
  Wallet: FaWallet,
  Support: FaLifeRing,
  Profile: FaUser,
}

const BottomNavigation = ({ items, currentPath }) => (
  <div className="border-t border-card-border bg-white px-3 py-2 shadow-[0_-12px_40px_rgba(15,23,42,0.08)]">
    <div className="flex items-center justify-between gap-1">
      {items.map((item) => {
        const Icon = iconMap[item.label] || FaHome
        const active = currentPath === item.path
        return (
          <Link key={item.path} to={item.path} className={`flex flex-1 flex-col items-center rounded-3xl px-3 py-2 text-xs ${active ? 'text-primary' : 'text-secondary-text'} hover:text-primary`}>
            <Icon className="mb-1 h-5 w-5" />
            {item.label}
          </Link>
        )
      })}
    </div>
  </div>
)

export default BottomNavigation
